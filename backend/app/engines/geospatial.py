import math
try:
    from shapely.geometry import Point
    from shapely.ops import transform
    from pyproj import Transformer
except Exception:
    Point = None


def coverage_area_score(lat1, lon1, radius1, lat2, lon2, radius2):
    """Percent of combined coverage area shared by two circular project areas."""
    if Point is not None:
        to_meters = Transformer.from_crs("EPSG:4326", "EPSG:3857", always_xy=True)
        p1 = transform(to_meters.transform, Point(lon1, lat1)).buffer(radius1 * 1000)
        p2 = transform(to_meters.transform, Point(lon2, lat2)).buffer(radius2 * 1000)
        intersection = p1.intersection(p2).area
        combined = p1.union(p2).area
        if combined <= 0:
            return 0.0
        return round(min(100.0, intersection / combined * 100.0), 2)

    # Haversine fallback used only if Shapely/PyProj is unavailable.
    dlat = math.radians(lat2-lat1)
    dlon = math.radians(lon2-lon1)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1))*math.cos(math.radians(lat2))*math.sin(dlon/2)**2
    distance = 6371 * 2 * math.asin(min(1, math.sqrt(a)))
    union_radius = max(radius1, radius2)
    overlap = max(0, 1 - distance/max(union_radius*2, 0.001))
    return round(overlap * 100, 2)
