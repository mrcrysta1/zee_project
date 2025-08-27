from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import math
import httpx
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class PrayerTimes(BaseModel):
    fajr: str
    sunrise: str
    dhuhr: str
    asr: str
    maghrib: str
    isha: str
    date: str
    city: str

class QiblaDirection(BaseModel):
    direction: float
    distance: str
    city: str

class ZakatCalculation(BaseModel):
    cash: float = 0
    savings: float = 0
    gold: float = 0
    silver: float = 0
    business: float = 0
    investments: float = 0
    debts: float = 0

class ZakatResult(BaseModel):
    total_assets: float
    total_debts: float
    net_wealth: float
    nisab_threshold: float
    zakat_due: float
    is_eligible: bool

class CryptoPrice(BaseModel):
    symbol: str
    name: str
    price: float
    change_24h: float
    last_updated: datetime

class WeatherData(BaseModel):
    city: str
    temperature: float
    condition: str
    humidity: float
    wind_speed: float
    last_updated: datetime

class CurrencyRate(BaseModel):
    base: str
    rates: Dict[str, float]
    last_updated: datetime

class IslamicDate(BaseModel):
    hijri_date: str
    gregorian_date: str
    day_name: str

# City coordinates for calculations
CITY_COORDINATES = {
    "Mecca": {"lat": 21.4225, "lng": 39.8262},
    "Medina": {"lat": 24.4686, "lng": 39.6142},
    "New York": {"lat": 40.7128, "lng": -74.0060},
    "London": {"lat": 51.5074, "lng": -0.1278},
    "Dubai": {"lat": 25.2048, "lng": 55.2708},
    "Istanbul": {"lat": 41.0082, "lng": 28.9784},
    "Cairo": {"lat": 30.0444, "lng": 31.2357},
    "Jakarta": {"lat": -6.2088, "lng": 106.8456},
    "Karachi": {"lat": 24.8607, "lng": 67.0011},
    "Riyadh": {"lat": 24.7136, "lng": 46.6753}
}

# Islamic calculation functions
def calculate_qibla_direction(lat1: float, lng1: float) -> Dict[str, Any]:
    """Calculate Qibla direction from given coordinates to Mecca"""
    # Mecca coordinates
    lat2, lng2 = 21.4225, 39.8262
    
    # Convert to radians
    lat1_rad = math.radians(lat1)
    lat2_rad = math.radians(lat2)
    lng_diff = math.radians(lng2 - lng1)
    
    # Calculate bearing
    y = math.sin(lng_diff) * math.cos(lat2_rad)
    x = math.cos(lat1_rad) * math.sin(lat2_rad) - math.sin(lat1_rad) * math.cos(lat2_rad) * math.cos(lng_diff)
    
    bearing = math.atan2(y, x)
    bearing_deg = (math.degrees(bearing) + 360) % 360
    
    # Calculate distance using Haversine formula
    dlat = lat2_rad - lat1_rad
    dlng = lng_diff
    a = math.sin(dlat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(dlng/2)**2
    c = 2 * math.asin(math.sqrt(a))
    distance_km = 6371 * c
    
    return {
        "direction": round(bearing_deg, 1),
        "distance": f"{distance_km:,.0f} km"
    }

def calculate_prayer_times(lat: float, lng: float, date: datetime) -> Dict[str, str]:
    """Calculate prayer times for given location and date"""
    # Simplified prayer time calculation
    # In production, you'd use a proper Islamic prayer time library
    
    # Calculate day of year and solar declination
    day_of_year = date.timetuple().tm_yday
    solar_declination = 23.45 * math.sin(math.radians(360 * (284 + day_of_year) / 365))
    
    # Time corrections based on longitude
    time_correction = (lng - 15 * int(lng / 15)) / 15
    
    # Calculate sunrise and sunset times (simplified)
    lat_rad = math.radians(lat)
    decl_rad = math.radians(solar_declination)
    
    hour_angle = math.degrees(math.acos(-math.tan(lat_rad) * math.tan(decl_rad)))
    
    sunrise_time = 12 - hour_angle / 15 - time_correction
    sunset_time = 12 + hour_angle / 15 - time_correction
    
    # Calculate prayer times based on sunrise/sunset
    fajr_time = sunrise_time - 1.5
    dhuhr_time = 12 - time_correction
    asr_time = dhuhr_time + 4
    maghrib_time = sunset_time + 0.1
    isha_time = maghrib_time + 1.5
    
    def format_time(time_float):
        hours = int(time_float) % 24
        minutes = int((time_float % 1) * 60)
        return f"{hours:02d}:{minutes:02d}"
    
    return {
        "fajr": format_time(fajr_time),
        "sunrise": format_time(sunrise_time),
        "dhuhr": format_time(dhuhr_time),
        "asr": format_time(asr_time),
        "maghrib": format_time(maghrib_time),
        "isha": format_time(isha_time)
    }

def calculate_zakat(wealth: ZakatCalculation) -> ZakatResult:
    """Calculate Zakat based on wealth assessment"""
    total_assets = (
        wealth.cash + wealth.savings + wealth.gold + 
        wealth.silver + wealth.business + wealth.investments
    )
    
    net_wealth = total_assets - wealth.debts
    
    # Nisab thresholds (in USD, approximate values)
    gold_nisab = 87.48 * 65  # 87.48 grams * $65/gram
    silver_nisab = 612.36 * 0.8  # 612.36 grams * $0.8/gram
    
    # Use the lower nisab threshold (more favorable to payer)
    nisab_threshold = min(gold_nisab, silver_nisab)
    
    zakat_due = net_wealth * 0.025 if net_wealth >= nisab_threshold else 0
    
    return ZakatResult(
        total_assets=total_assets,
        total_debts=wealth.debts,
        net_wealth=net_wealth,
        nisab_threshold=nisab_threshold,
        zakat_due=zakat_due,
        is_eligible=net_wealth >= nisab_threshold
    )

# Routes
@api_router.get("/")
async def root():
    return {"message": "Zee Tools API - Islamic Utilities Platform"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
