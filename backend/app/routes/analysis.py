from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Project, Community
from ..engines.geospatial import coverage_area_score
from ..engines.semantic import SemanticEngine
from ..engines.overlap import beneficiary_score, timeline_score
from ..engines.optimizer import optimize

router = APIRouter(prefix="/api", tags=["analysis"])
semantic_engine = SemanticEngine()


@router.get("/communities")
def communities(db: Session = Depends(get_db)):
    rows = db.query(Community).order_by(Community.id).all()
    result = []
    for c in rows:
        unmet = max(0, c.required_quantity-c.available_supply)
        result.append({
            "id": c.id, "name": c.name, "latitude": c.latitude, "longitude": c.longitude,
            "population": c.population, "resource_type": c.resource_type,
            "required_quantity": c.required_quantity, "available_supply": c.available_supply,
            "unmet_demand": unmet
        })
    return result


@router.get("/overlaps")
def overlaps(db: Session = Depends(get_db)):
    projects = db.query(Project).all()
    output = []
    for i, a in enumerate(projects):
        for b in projects[i+1:]:
            geo = coverage_area_score(a.latitude,a.longitude,a.radius_km,b.latitude,b.longitude,b.radius_km)
            semantic, status = semantic_engine.score_pair(a.description+" "+a.category,b.description+" "+b.category)
            bene = beneficiary_score(a.beneficiary_group,b.beneficiary_group)
            time = timeline_score(a.start_date,a.end_date,b.start_date,b.end_date)
            score = round(0.35*geo+0.30*semantic+0.25*bene+0.10*time, 2)
            if score >= 45:
                risk = "High" if score >= 75 else "Moderate"
                output.append({
                    "id": f"{a.id}-{b.id}", "project_a": a, "project_b": b,
                    "score": score, "risk": risk, "geographic": geo, "semantic": semantic,
                    "beneficiary": bene, "timeline": time, "semantic_engine": status,
                    "explanation": "Shared geography, beneficiary profile, operating period and/or objectives indicate a coordination opportunity.",
                    "action": "Coordinate delivery and confirm whether demand is sufficient before reallocating resources."
                })
    return sorted(output, key=lambda x: x["score"], reverse=True)


@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    projects = db.query(Project).all()
    communities = db.query(Community).all()
    overlaps_list = overlaps(db)
    underserved = [c for c in communities if c.required_quantity-c.available_supply > 0]
    required = sum(c.required_quantity for c in communities)
    available = sum(c.available_supply for c in communities)
    return {
        "active_projects": len([p for p in projects if p.status == "Active"]),
        "overlap_alerts": len(overlaps_list),
        "underserved": len(underserved),
        "resource_utilization": round(available/required*100,1) if required else 0,
        "projects": projects, "communities": communities, "overlaps": overlaps_list
    }


@router.get("/optimizer")
def optimizer(db: Session = Depends(get_db)):
    projects = db.query(Project).all()
    communities = db.query(Community).all()
    return optimize(projects, communities)
