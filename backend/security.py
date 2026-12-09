import hashlib
import os
import secrets

def hash_password(password: str) -> str:
    """Hash password using standard PBKDF2-HMAC-SHA256 with 100,000 iterations and random salt."""
    salt = os.urandom(16).hex()
    key = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt.encode('utf-8'), 100000)
    return f"pbkdf2:sha256:100000${salt}${key.hex()}"

def verify_password(plain_password: str, stored_hash: str) -> bool:
    """Verify password against stored PBKDF2 hash or plain fallback for seed accounts."""
    if not stored_hash:
        return False
    
    if stored_hash.startswith("pbkdf2:"):
        try:
            algorithm, salt, key = stored_hash.split("$")
            recomputed = hashlib.pbkdf2_hmac('sha256', plain_password.encode('utf-8'), salt.encode('utf-8'), 100000)
            return secrets.compare_digest(recomputed.hex(), key)
        except Exception:
            return False
            
    # Fallback comparison for demo seed records
    return secrets.compare_digest(plain_password, stored_hash)

def generate_session_token(user_id: int, email: str) -> str:
    """Generate a cryptographic session bearer token."""
    raw = f"{user_id}:{email}:{secrets.token_hex(16)}"
    return hashlib.sha256(raw.encode('utf-8')).hexdigest()
