from datetime import date


def beneficiary_score(a, b):
    beneficiaries_a = {x.strip().lower() for x in a.split(",")}
    beneficiaries_b = {x.strip().lower() for x in b.split(",")}
    if not beneficiaries_a or not beneficiaries_b:
        return 0.0
    exact = len(beneficiaries_a & beneficiaries_b)
    union = len(beneficiaries_a | beneficiaries_b)
    return round(exact / union * 100.0, 2)


def timeline_score(start_a, end_a, start_b, end_b):
    start = max(start_a, start_b)
    end = min(end_a, end_b)
    overlap = max(0, (end - start).days + 1)
    union = max((end_a - start_a).days + 1, 1) + max((end_b - start_b).days + 1, 1) - overlap
    return round(overlap / union * 100.0, 2)
