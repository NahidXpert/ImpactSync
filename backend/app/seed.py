from datetime import date
from .database import SessionLocal, engine, Base
from .models import Project, Community


COMMUNITIES = [
    ("Mirpur Learning Zone",23.8067,90.3689,180000,"Education Kits",500,500),
    ("Mohakhali Community",23.7800,90.4079,95000,"Education Kits",500,0),
    ("Uttara North",23.8759,90.3795,125000,"Education Kits",500,0),
    ("Rampura Relief Area",23.7630,90.4240,140000,"Food Packs",1000,650),
    ("Savar East",23.8583,90.2654,210000,"Medical Supplies",800,450),
    ("Keraniganj South",23.6955,90.4077,175000,"Clean Water",900,300),
    ("Gazipur Hub",23.9999,90.4203,220000,"Education Kits",700,400),
    ("Narayanganj West",23.6238,90.4990,165000,"Medical Supplies",750,500),
    ("Cumilla Junction",23.4607,91.1809,190000,"Clean Water",650,200),
    ("Sylhet Riverside",24.8949,91.8687,155000,"Food Packs",600,600),
]


PROJECTS = [
    ("Dhaka School Kit Initiative","BrightFuture Bangladesh","Distribute educational kits and learning materials to underserved students","Education",23.8067,90.3689,8,"School-aged children","Education Kits",500,"2026-01-01","2026-06-30","Active"),
    ("Youth Learning Support","Shikhya Network","Provide school supplies and learning resources to low-income students","Education",23.8067,90.3689,7,"School-aged children","Education Kits",500,"2026-02-01","2026-07-31","Active"),
    ("Community Literacy Drive","Access for All","Supply educational kits and tutor support for community learning","Education",23.8067,90.3689,9,"Students and youth","Education Kits",500,"2026-01-15","2026-06-15","Active"),
    ("Mohakhali Student Materials","BrightFuture Bangladesh","Deliver school kits to students near Mohakhali","Education",23.7800,90.4079,5,"School-aged children","Education Kits",300,"2026-03-01","2026-08-31","Planning"),
    ("Uttara Learning Access","Shikhya Network","Improve access to classroom supplies in northern Dhaka","Education",23.8759,90.3795,6,"School-aged children","Education Kits",350,"2026-03-15","2026-09-30","Planning"),
    ("Rampura Nutrition Support","HopeGrid","Distribute fortified food packs and nutrition guidance","Nutrition",23.7630,90.4240,8,"Families","Food Packs",700,"2026-01-01","2026-05-31","Active"),
    ("East Dhaka Relief","CareBridge","Provide emergency food packages to vulnerable households","Relief",23.7630,90.4240,10,"Low-income families","Food Packs",500,"2026-02-01","2026-07-31","Active"),
    ("Savar Mobile Clinic","HealthReach","Deliver primary healthcare supplies and mobile clinic services","Healthcare",23.8583,90.2654,12,"Rural residents","Medical Supplies",600,"2026-01-15","2026-10-31","Active"),
    ("Dhaka Industrial Health","CareBridge","Supply basic medical packs to workers and families","Healthcare",23.6955,90.4077,9,"Industrial workers","Medical Supplies",400,"2026-04-01","2026-09-30","Planning"),
    ("Keraniganj Safe Water","AquaPartnership","Install filtration supplies and distribute clean water containers","Water",23.6955,90.4077,11,"Households","Clean Water",700,"2026-01-01","2026-12-31","Active"),
    ("Clean Water for South Dhaka","HopeGrid","Provide water purification kits and safe storage solutions","Water",23.6955,90.4077,8,"Low-income households","Clean Water",450,"2026-02-15","2026-08-15","Active"),
    ("Gazipur Girls Education","Access for All","Support girls with school kits and learning access","Education",23.9999,90.4203,10,"Female students","Education Kits",500,"2026-03-01","2026-11-30","Planning"),
    ("Narayanganj Maternal Care","HealthReach","Provide maternal health supplies and community screening","Healthcare",23.6238,90.4990,10,"Mothers","Medical Supplies",550,"2026-02-01","2026-08-31","Active"),
    ("Cumilla Water Access","AquaPartnership","Expand safe water access through community distribution points","Water",23.4607,91.1809,14,"Rural households","Clean Water",500,"2026-01-15","2026-10-15","Active"),
    ("Sylhet Flood Food Relief","CareBridge","Distribute food packs to flood-affected households","Relief",24.8949,91.8687,13,"Flood-affected families","Food Packs",800,"2026-05-01","2026-09-30","Planning"),
]


def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(Project).count() == 0:
            for row in PROJECTS:
                db.add(Project(name=row[0],organization=row[1],description=row[2],category=row[3],
                    latitude=row[4],longitude=row[5],radius_km=row[6],beneficiary_group=row[7],
                    resource_type=row[8],resource_quantity=row[9],start_date=date.fromisoformat(row[10]),
                    end_date=date.fromisoformat(row[11]),status=row[12]))
        if db.query(Community).count() == 0:
            for row in COMMUNITIES:
                db.add(Community(name=row[0],latitude=row[1],longitude=row[2],population=row[3],
                    resource_type=row[4],required_quantity=row[5],available_supply=row[6]))
        db.commit()
    finally:
        db.close()
