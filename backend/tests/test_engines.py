from datetime import date
from app.engines.overlap import timeline_score, beneficiary_score
from app.engines.geospatial import coverage_area_score
from app.engines.optimizer import optimize
from app.models import Project, Community


def test_timeline_overlap_is_normalized():
    score = timeline_score(date(2026,1,1), date(2026,12,31), date(2026,6,1), date(2026,8,31))
    assert 0 <= score <= 100


def test_beneficiary_similarity():
    assert beneficiary_score("school-aged children, youth", "school-aged children") == 50


def test_geographic_overlap_uses_projected_areas():
    same = coverage_area_score(23.8067,90.3689,8,23.8067,90.3689,8)
    distant = coverage_area_score(23.8067,90.3689,8,24.8949,91.8687,8)
    assert same == 100
    assert distant < same


def test_optimizer_reduces_unmet_demand_without_negative_supply():
    project = Project(id=1,name="Educational Kit Project",organization="A",description="",
        category="Education",latitude=23.8067,longitude=90.3689,radius_km=8,
        beneficiary_group="Students",resource_type="Education Kits",resource_quantity=500,
        start_date=date(2026,1,1),end_date=date(2026,12,31),status="Active")
    gap1 = Community(id=1,name="Community A",latitude=23.8067,longitude=90.3689,population=100,
        resource_type="Education Kits",required_quantity=500,available_supply=500)
    gap2 = Community(id=2,name="Community B",latitude=23.78,longitude=90.4079,population=100,
        resource_type="Education Kits",required_quantity=500,available_supply=0)
    result = optimize([project], [gap1,gap2])
    assert sum(r["quantity"] for r in result["recommendations"]) == 500
    assert result["summary"]["after_remaining"] == 0
