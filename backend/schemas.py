from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

# --- Auth Schemas ---
class UserRegister(BaseModel):
    email: str
    password: str = Field(min_length=6)
    full_name: str
    role: str = "elderly" # elderly | caregiver | doctor | admin
    state: str = "Assam"
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class GoogleAuthRequest(BaseModel):
    email: str
    full_name: str
    role: str = "elderly"
    google_id: Optional[str] = None
    avatar_url: Optional[str] = None
    state: Optional[str] = "Assam"

class PasswordResetRequest(BaseModel):
    email: str
    new_password: str = Field(min_length=6)

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    state: str
    phone: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class AuthTokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# --- Patient Schemas ---
class PatientBase(BaseModel):
    name: str
    age: int
    gender: str = "Male"
    state: str = "Assam"
    location: str = "Guwahati, Assam"
    caregiver_name: str = "Ritu Baruah"
    caregiver_relation: str = "Daughter"
    caregiver_phone: str = "+91 94350 82194"
    condition: str = "Early Dementia & Cognitive Support"
    abha_id: Optional[str] = "91-2304-5821-9014"
    current_level: str = "Medium"
    cognitive_index: float = 84.0
    adherence_rate: float = 94.0
    water_glasses: int = 0
    water_goal: int = 8
    daily_mood: str = "Calm & Alert"

class PatientCreate(PatientBase):
    id: Optional[str] = None

class PatientUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    state: Optional[str] = None
    location: Optional[str] = None
    caregiver_name: Optional[str] = None
    caregiver_relation: Optional[str] = None
    caregiver_phone: Optional[str] = None
    condition: Optional[str] = None
    current_level: Optional[str] = None
    cognitive_index: Optional[float] = None
    water_glasses: Optional[int] = None
    daily_mood: Optional[str] = None

class PatientResponse(PatientBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

# --- Session Schemas ---
class GameSessionCreate(BaseModel):
    patient_id: str
    activity_type: str
    difficulty_level: str = "Medium"
    accuracy_pct: float
    response_time_sec: float
    errors_count: int = 0
    is_offline: bool = False

class GameSessionResponse(BaseModel):
    id: str
    patient_id: str
    activity_type: str
    difficulty_level: str
    accuracy_pct: float
    response_time_sec: float
    errors_count: int
    cognitive_score: float
    recommended_next: str
    ml_confidence: float
    timestamp: datetime
    is_offline: bool

    class Config:
        from_attributes = True

# --- Reminder Schemas ---
class ReminderCreate(BaseModel):
    patient_id: str
    title: str
    time: str
    category: str = "medication"
    dosage: Optional[str] = ""
    audio_text: Optional[str] = ""

class ReminderResponse(BaseModel):
    id: str
    patient_id: str
    title: str
    time: str
    category: str
    dosage: str
    completed: bool
    audio_text: str

    class Config:
        from_attributes = True

# --- Alert Schemas ---
class AlertCreate(BaseModel):
    patient_id: str
    title: str
    message: str
    type: str = "info" # positive | warning | info
    source: str = "Clinical AI Engine"

class AlertResponse(BaseModel):
    id: str
    patient_id: str
    title: str
    message: str
    type: str
    source: str
    timestamp: datetime

    class Config:
        from_attributes = True

# --- MMSE Screening Schemas ---
class MMSEScreeningCreate(BaseModel):
    patient_id: str
    orientation_score: int # 0-10
    recall_score: int # 0-6
    attention_score: int # 0-5
    language_score: int # 0-9
    clinician_notes: Optional[str] = ""

class MMSEScreeningResponse(BaseModel):
    id: str
    patient_id: str
    total_score: int
    orientation_score: int
    recall_score: int
    attention_score: int
    language_score: int
    interpretation: str
    clinician_notes: str
    timestamp: datetime

    class Config:
        from_attributes = True
