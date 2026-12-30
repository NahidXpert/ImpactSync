import math
from collections import defaultdict


def haversine_km(a, b):
    lat1, lon1 = a
    lat2, lon2 = b
    dlat = math.radians(lat2-lat1)
    dlon = math.radians(lon2-lon1)
    x = math.sin(dlat/2)**2 + math.cos(math.radians(lat1))*math.cos(math.radians(lat2))*math.sin(dlon/2)**2
    return 6371 * 2 * math.asin(min(1, math.sqrt(x)))


def optimize(projects, communities):
    gaps = []
    for community in communities:
        unmet = max(0, community.required_quantity - community.available_supply)
        gaps.append({"community": community, "unmet": unmet})

    surplus = defaultdict(int)
    sources = defaultdict(list)
    for project in projects:
        surplus[project.resource_type] += max(0, project.resource_quantity)
        sources[project.resource_type].append(project)

    # Reserve projected supply already represented at community level.
    allocated_supply = defaultdict(int)
    recommendations = []
    for gap in sorted(gaps, key=lambda g: g["unmet"], reverse=True):
        community = gap["community"]
        unmet = gap["unmet"]
        if unmet <= 0:
            continue
        for project in sorted(
            sources[community.resource_type],
            key=lambda p: haversine_km((p.latitude,p.longitude),(community.latitude,community.longitude))
        ):
            if unmet <= 0:
                break
            already_allocated = allocated_supply[(project.id, project.resource_type)]
            available = max(0, project.resource_quantity - already_allocated)
            transfer = min(unmet, available)
            if transfer <= 0:
                continue
            allocated_supply[(project.id, project.resource_type)] += transfer
            unmet -= transfer
            recommendations.append({
                "source_project_id": project.id,
                "source_organization": project.organization,
                "source_community": project.name,
                "destination_community": community.name,
                "resource_type": project.resource_type,
                "quantity": transfer,
                "reason": f"Transferable surplus can address an unmet {project.resource_type.lower()} need.",
                "distance_km": round(haversine_km((project.latitude,project.longitude),(community.latitude,community.longitude)), 1),
                "estimated_fulfillment": round(transfer/community.required_quantity*100, 1) if community.required_quantity else 0
            })

    before = sum(c.available_supply for c in communities)
    required = sum(c.required_quantity for c in communities)
    optimized_supply = before + sum(r["quantity"] for r in recommendations)
    return {
        "recommendations": recommendations,
        "summary": {
            "before_fulfilled": min(required, before),
            "before_remaining": max(0, required-before),
            "after_fulfilled": min(required, optimized_supply),
            "after_remaining": max(0, required-optimized_supply),
            "resource_utilization_before": round(before/required*100, 1) if required else 0,
            "resource_utilization_after": round(optimized_supply/required*100, 1) if required else 0,
            "total_required": required,
        }
    }
