import pytest
from app.schemas.pkb import ProfileCreate, EducationCreate, SkillCreate, ProjectCreate, ExperienceCreate, AchievementCreate, CertificationCreate, PreferenceCreate

def test_health_endpoint(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_create_profile(client):
    profile_data = {
        "full_name": "John Doe",
        "email": "john@example.com",
        "phone": "1234567890",
        "location": "New York, NY",
        "summary": "Full-stack engineer"
    }
    response = client.post("/api/v1/profiles/", json=profile_data)
    assert response.status_code == 200
    data = response.json()
    assert data["full_name"] == profile_data["full_name"]
    assert data["email"] == profile_data["email"]
    assert "id" in data

def test_duplicate_email_profile(client):
    profile_data = {
        "full_name": "John Doe",
        "email": "duplicate@example.com"
    }
    client.post("/api/v1/profiles/", json=profile_data)
    response = client.post("/api/v1/profiles/", json=profile_data)
    assert response.status_code == 400
    assert "already exists" in response.json()["detail"]

def test_profile_not_found(client):
    response = client.get("/api/v1/profiles/non-existent-id")
    assert response.status_code == 404

def test_education_crud(client):
    # Create profile
    profile = client.post("/api/v1/profiles/", json={"full_name": "Edu Student", "email": "edu@example.com"}).json()
    profile_id = profile["id"]

    # Create education
    edu_data = {
        "institution": "MIT",
        "degree": "B.S.",
        "branch": "Computer Science",
        "graduation_year": 2024,
        "cgpa": "4.0"
    }
    response = client.post(f"/api/v1/educations/?profile_id={profile_id}", json=edu_data)
    assert response.status_code == 200
    edu_id = response.json()["id"]

    # Read
    response = client.get(f"/api/v1/educations/{edu_id}")
    assert response.status_code == 200
    assert response.json()["institution"] == "MIT"

    # Read by profile
    response = client.get(f"/api/v1/educations/profile/{profile_id}")
    assert response.status_code == 200
    assert len(response.json()) == 1

    # Update
    response = client.put(f"/api/v1/educations/{edu_id}", json={"institution": "Stanford"})
    assert response.status_code == 200
    assert response.json()["institution"] == "Stanford"

    # Delete
    response = client.delete(f"/api/v1/educations/{edu_id}")
    assert response.status_code == 200
    response = client.get(f"/api/v1/educations/{edu_id}")
    assert response.status_code == 404

def test_skill_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Skill Master", "email": "skill@example.com"}).json()
    profile_id = profile["id"]

    skill_data = {"name": "Python", "category": "Programming", "proficiency_level": "Expert"}
    response = client.post(f"/api/v1/skills/?profile_id={profile_id}", json=skill_data)
    assert response.status_code == 200
    skill_id = response.json()["id"]

    assert client.get(f"/api/v1/skills/{skill_id}").status_code == 200
    assert client.get(f"/api/v1/skills/profile/{profile_id}").status_code == 200

    client.put(f"/api/v1/skills/{skill_id}", json={"proficiency_level": "Intermediate"})
    assert client.get(f"/api/v1/skills/{skill_id}").json()["proficiency_level"] == "Intermediate"

    client.delete(f"/api/v1/skills/{skill_id}")
    assert client.get(f"/api/v1/skills/{skill_id}").status_code == 404

def test_project_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Builder", "email": "build@example.com"}).json()
    profile_id = profile["id"]

    project_data = {"title": "GLaDOS", "description": "AI Agent", "technologies": "FastAPI, React"}
    response = client.post(f"/api/v1/projects/?profile_id={profile_id}", json=project_data)
    assert response.status_code == 200
    project_id = response.json()["id"]

    assert client.get(f"/api/v1/projects/{project_id}").status_code == 200
    client.delete(f"/api/v1/projects/{project_id}")
    assert client.get(f"/api/v1/projects/{project_id}").status_code == 404

def test_experience_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Worker", "email": "work@example.com"}).json()
    profile_id = profile["id"]

    exp_data = {"company": "Anthropic", "role": "AI Engineer", "start_date": "2024-01-01"}
    response = client.post(f"/api/v1/experiences/?profile_id={profile_id}", json=exp_data)
    assert response.status_code == 200
    exp_id = response.json()["id"]

    assert client.get(f"/api/v1/experiences/{exp_id}").status_code == 200
    client.delete(f"/api/v1/experiences/{exp_id}")
    assert client.get(f"/api/v1/experiences/{exp_id}").status_code == 404

def test_achievement_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Winner", "email": "win@example.com"}).json()
    profile_id = profile["id"]

    ach_data = {"title": "Hackathon Winner", "description": "1st place"}
    response = client.post(f"/api/v1/achievements/?profile_id={profile_id}", json=ach_data)
    assert response.status_code == 200
    ach_id = response.json()["id"]

    assert client.get(f"/api/v1/achievements/{ach_id}").status_code == 200
    client.delete(f"/api/v1/achievements/{ach_id}")
    assert client.get(f"/api/v1/achievements/{ach_id}").status_code == 404

def test_certification_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Certified", "email": "cert@example.com"}).json()
    profile_id = profile["id"]

    cert_data = {"name": "AWS Solutions Architect", "issuer": "Amazon"}
    response = client.post(f"/api/v1/certifications/?profile_id={profile_id}", json=cert_data)
    assert response.status_code == 200
    cert_id = response.json()["id"]

    assert client.get(f"/api/v1/certifications/{cert_id}").status_code == 200
    client.delete(f"/api/v1/certifications/{cert_id}")
    assert client.get(f"/api/v1/certifications/{cert_id}").status_code == 404

def test_preference_crud(client):
    profile = client.post("/api/v1/profiles/", json={"full_name": "Choosy", "email": "pref@example.com"}).json()
    profile_id = profile["id"]

    pref_data = {"preferred_roles": "Engineer", "remote_only": True}
    response = client.post(f"/api/v1/preferences/?profile_id={profile_id}", json=pref_data)
    assert response.status_code == 200
    pref_id = response.json()["id"]

    # Test singleton constraint
    response = client.post(f"/api/v1/preferences/?profile_id={profile_id}", json=pref_data)
    assert response.status_code == 400

    assert client.get(f"/api/v1/preferences/profile/{profile_id}").status_code == 200
    client.delete(f"/api/v1/preferences/{pref_id}")
    # Preference deleted via /profile/{profile_id} endpoint only, verify delete via profile endpoint returns 404
    assert client.get(f"/api/v1/preferences/profile/{profile_id}").status_code == 404

def test_cascade_delete(client):
    # Create profile with multiple relations
    profile = client.post("/api/v1/profiles/", json={"full_name": "Delete Me", "email": "delete@example.com"}).json()
    profile_id = profile["id"]

    client.post(f"/api/v1/educations/?profile_id={profile_id}", json={"institution": "X", "degree": "Y"})
    client.post(f"/api/v1/skills/?profile_id={profile_id}", json={"name": "S"})

    # Check they exist
    assert len(client.get(f"/api/v1/educations/profile/{profile_id}").json()) == 1
    assert len(client.get(f"/api/v1/skills/profile/{profile_id}").json()) == 1

    # Delete profile
    client.delete(f"/api/v1/profiles/{profile_id}")

    # Check they are gone (cascade)
    assert len(client.get(f"/api/v1/educations/profile/{profile_id}").json()) == 0
    assert len(client.get(f"/api/v1/skills/profile/{profile_id}").json()) == 0

def test_invalid_input(client):
    # Missing required fields for Education
    profile = client.post("/api/v1/profiles/", json={"full_name": "Invalid", "email": "invalid@example.com"}).json()
    profile_id = profile["id"]

    response = client.post(f"/api/v1/educations/?profile_id={profile_id}", json={"institution": "Only Institution"})
    assert response.status_code == 422 # Validation error
