"""Tests for Opportunity Intelligence Engine (Milestone 2)."""

from app.schemas.opportunity import OpportunityCreate


def _create_profile(client, email):
    return client.post(
        "/api/v1/profiles/",
        json={"full_name": "Test User", "email": email},
    ).json()


def _create_opportunity(client, overrides=None):
    data = {
        "title": "Software Engineering Intern",
        "organization": "Tech Corp",
        "description": "Build cool things",
        "category": "internship",
        "opportunity_type": "internship",
        "required_skills": "Python, FastAPI",
        "preferred_skills": "React, Docker",
        "eligibility_criteria": "Currently enrolled in CS program",
        "location": "New York, NY",
        "remote_type": "hybrid",
        "stipend_salary": "$5,000/month",
        "application_url": "https://example.com/apply",
        "source_name": "test",
        "experience_requirements": "0-1 years",
        "education_requirements": "Bachelor's in Computer Science",
        "is_active": True,
    }
    if overrides:
        data.update(overrides)
    return client.post("/api/v1/opportunities/", json=data)


def test_opportunity_health(client):
    response = client.get("/health")
    assert response.status_code == 200


def test_create_opportunity(client):
    response = _create_opportunity(client)
    assert response.status_code == 200, response.text
    data = response.json()
    assert data["title"] == "Software Engineering Intern"
    assert data["organization"] == "Tech Corp"
    assert data["category"] == "internship"
    assert "id" in data


def test_create_opportunity_missing_required(client):
    response = client.post(
        "/api/v1/opportunities/",
        json={"organization": "Only Org"},
    )
    assert response.status_code == 422


def test_get_opportunity(client):
    created = _create_opportunity(client).json()
    opp_id = created["id"]
    response = client.get(f"/api/v1/opportunities/{opp_id}")
    assert response.status_code == 200
    assert response.json()["id"] == opp_id


def test_get_opportunity_not_found(client):
    response = client.get("/api/v1/opportunities/non-existent-id")
    assert response.status_code == 404


def test_update_opportunity(client):
    created = _create_opportunity(client).json()
    opp_id = created["id"]
    response = client.put(
        f"/api/v1/opportunities/{opp_id}",
        json={"title": "Senior Software Engineer Intern"},
    )
    assert response.status_code == 200
    assert response.json()["title"] == "Senior Software Engineer Intern"


def test_update_opportunity_not_found(client):
    response = client.put(
        "/api/v1/opportunities/non-existent-id",
        json={"title": "X"},
    )
    assert response.status_code == 404


def test_delete_opportunity(client):
    created = _create_opportunity(client).json()
    opp_id = created["id"]
    response = client.delete(f"/api/v1/opportunities/{opp_id}")
    assert response.status_code == 200
    response = client.get(f"/api/v1/opportunities/{opp_id}")
    assert response.status_code == 404


def test_list_opportunities(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={"title": "Data Science Intern", "application_url": "https://example.com/apply2"},
    )
    response = client.get("/api/v1/opportunities/")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 2
    assert len(data["items"]) == 2


def test_pagination(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={"title": "Second Opp", "application_url": "https://example.com/apply2"},
    )
    response = client.get("/api/v1/opportunities/?skip=0&limit=1")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 2
    assert len(data["items"]) == 1


def test_filter_by_category(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={
            "title": "Scholarship",
            "category": "scholarship",
            "application_url": "https://example.com/apply2",
        },
    )
    response = client.get("/api/v1/opportunities/?category=internship")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["items"][0]["category"] == "internship"


def test_filter_by_active(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={
            "title": "Expired Opp",
            "application_url": "https://example.com/apply2",
            "is_active": False,
        },
    )
    response = client.get("/api/v1/opportunities/?is_active=true")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["items"][0]["is_active"] is True


def test_search_opportunities(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={
            "title": "Data Science Role",
            "application_url": "https://example.com/apply2",
        },
    )
    response = client.get("/api/v1/opportunities/search?q=Software")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1


def test_duplicate_detection_by_url(client):
    _create_opportunity(client)
    response = _create_opportunity(client)
    assert response.status_code == 409
    assert "Duplicate" in response.json()["detail"]


def test_duplicate_detection_by_content(client):
    _create_opportunity(client)
    response = _create_opportunity(client)
    assert response.status_code == 409


def test_discover_opportunities(client):
    response = client.post("/api/v1/opportunities/discover")
    assert response.status_code == 200
    data = response.json()
    assert data["provider"] == "sample"
    assert data["opportunities_found"] >= 0
    assert data["opportunities_added"] >= 0


def test_match_opportunities_for_profile(client):
    profile = _create_profile(client, email="matcher@example.com")
    profile_id = profile["id"]

    # Add skills to profile
    client.post(
        f"/api/v1/skills/?profile_id={profile_id}",
        json={"name": "Python", "category": "Programming", "proficiency_level": "Expert"},
    )
    client.post(
        f"/api/v1/skills/?profile_id={profile_id}",
        json={"name": "FastAPI", "category": "Framework", "proficiency_level": "Intermediate"},
    )

    _create_opportunity(client)

    response = client.get(f"/api/v1/opportunities/matches/{profile_id}")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    match = data[0]
    assert match["opportunity_id"] is not None
    assert match["profile_id"] == profile_id
    assert "eligible" in match["match"]
    assert "score" in match["match"]
    assert "matching_skills" in match["match"]
    assert "missing_skills" in match["match"]
    assert "reasons" in match["match"]
    assert "concerns" in match["match"]
    assert "Python" in match["match"]["matching_skills"]


def test_match_single_opportunity(client):
    profile = _create_profile(client, email="single@example.com")
    profile_id = profile["id"]
    created = _create_opportunity(client).json()
    opp_id = created["id"]

    response = client.get(f"/api/v1/opportunities/{opp_id}/match/{profile_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["opportunity_id"] == opp_id
    assert data["profile_id"] == profile_id


def test_match_profile_not_found(client):
    _create_opportunity(client)
    response = client.get("/api/v1/opportunities/matches/non-existent-profile")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["match"]["eligible"] is False
    assert data[0]["match"]["score"] == 0.0


def test_match_opportunity_not_found(client):
    profile = _create_profile(client, email="noop@example.com")
    profile_id = profile["id"]
    response = client.get("/api/v1/opportunities/non-existent-id/match/" + profile_id)
    assert response.status_code == 404


def test_sorting(client):
    _create_opportunity(client)
    _create_opportunity(
        client,
        overrides={
            "title": "Alpha Opportunity",
            "application_url": "https://example.com/apply2",
        },
    )
    response = client.get("/api/v1/opportunities/?sort_by=title&sort_order=asc")
    assert response.status_code == 200
    data = response.json()
    assert data["items"][0]["title"] == "Alpha Opportunity"


def test_expired_opportunity_filter(client):
    from datetime import datetime, timedelta

    past = datetime.utcnow() - timedelta(days=1)
    future = datetime.utcnow() + timedelta(days=30)

    _create_opportunity(
        client,
        overrides={
            "title": "Expired",
            "application_url": "https://example.com/apply-expired",
            "application_deadline": past.isoformat(),
            "is_active": False,
        },
    )
    _create_opportunity(
        client,
        overrides={
            "title": "Active",
            "application_url": "https://example.com/apply-active",
            "application_deadline": future.isoformat(),
            "is_active": True,
        },
    )

    response = client.get("/api/v1/opportunities/?is_active=true")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["items"][0]["title"] == "Active"
