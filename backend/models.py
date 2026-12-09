from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, default="elderly") # elderly | caregiver | doctor | admin
    state = Column(String, default="Assam")
    phone = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    patients = relationship("Patient", back_populates="user")

class Patient(Base):
    __tablename__ = "patients"

    id = Column(String, primary_key=True, index=True) # e.g. P001
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String, default="Male")
    state = Column(String, default="Assam")
    location = Column(String, default="Guwahati, Assam")
    caregiver_name = Column(String, default="Ritu Baruah")
    caregiver_relation = Column(String, default="Daughter")
    caregiver_phone = Column(String, default="+91 94350 82194")
    condition = Column(String, default="Early Dementia & Cognitive Support")
    abha_id = Column(String, default="91-2304-5821-9014") # Ayushman Bharat Health Account ID
    current_level = Column(String, default="Medium") # Easy | Medium | Advanced
    cognitive_index = Column(Float, default=84.0)
    adherence_rate = Column(Float, default=94.0)
    water_glasses = Column(Integer, default=0)
    water_goal = Column(Integer, default=8)
    daily_mood = Column(String, default="Calm & Alert")
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="patients")
    sessions = relationship("GameSession", back_populates="patient", cascade="all, delete-orphan")
    reminders = relationship("Reminder", back_populates="patient", cascade="all, delete-orphan")
    alerts = relationship("Alert", back_populates="patient", cascade="all, delete-orphan")
    screenings = relationship("MMSEScreening", back_populates="patient", cascade="all, delete-orphan")

class GameSession(Base):
    __tablename__ = "game_sessions"

    id = Column(String, primary_key=True, index=True) # e.g. SES-1001
    patient_id = Column(String, ForeignKey("patients.id"), nullable=False)
    activity_type = Column(String, nullable=False) # Cultural Memory Match | Sound Detective | Rhythm Sequence
    difficulty_level = Column(String, default="Medium")
    accuracy_pct = Column(Float, nullable=False)
    response_time_sec = Column(Float, nullable=False)
    errors_count = Column(Integer, default=0)
    cognitive_score = Column(Float, nullable=False)
    recommended_next = Column(String, default="Medium")
    ml_confidence = Column(Float, default=0.91)
    timestamp = Column(DateTime, default=datetime.utcnow)
    is_offline = Column(Boolean, default=False)

    patient = relationship("Patient", back_populates="sessions")

class Reminder(Base):
    __tablename__ = "reminders"

    id = Column(String, primary_key=True, index=True) # e.g. REM-1
    patient_id = Column(String, ForeignKey("patients.id"), nullable=False)
    title = Column(String, nullable=False)
    time = Column(String, nullable=False) # e.g. 08:30 AM
    category = Column(String, default="medication") # medication | hydration | routine
    dosage = Column(String, default="")
    completed = Column(Boolean, default=False)
    audio_text = Column(String, default="")

    patient = relationship("Patient", back_populates="reminders")

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"), nullable=False)
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String, default="info") # positive | warning | info
    source = Column(String, default="Clinical AI Engine")
    timestamp = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="alerts")

class MMSEScreening(Base):
    __tablename__ = "mmse_screenings"

    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"), nullable=False)
    total_score = Column(Integer, nullable=False) # 0 - 30
    orientation_score = Column(Integer, default=10) # 0 - 10
    recall_score = Column(Integer, default=6) # 0 - 6
    attention_score = Column(Integer, default=5) # 0 - 5
    language_score = Column(Integer, default=9) # 0 - 9
    interpretation = Column(String, default="Normal Cognitive Function")
    clinician_notes = Column(Text, default="")
    timestamp = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="screenings")
