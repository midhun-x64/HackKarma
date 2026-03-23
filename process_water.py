import re
import json

def process():
    with open(r"c:\Users\midhu\Downloads\Water_Consumption_Data_Dec_25_5.csv", "r", encoding="utf-8") as f:
        content = f.read().strip()
    
    pattern = r"([A-Za-z\.\s]+),(\d+),(\d+\.\d{2})"
    matches = re.findall(pattern, content)
    
    wards = []
    total_ml = 0.0
    total_conn = 0
    
    for name, conn_str, ml_str in matches:
        name = name.strip()
        if len(name) < 3 or 'Ward' == name:
            continue
            
        c = int(conn_str)
        m = float(ml_str)
        
        if c == 0: continue
        
        litres_day = (m * 1_000_000) / c / 30
        
        wards.append({
            "ward": name,
            "connections": c,
            "mlMonth": m,
            "litresPerHousehold": round(litres_day, 1)
        })
        
        total_conn += c
        total_ml += m
        
    avg_lpd = (total_ml * 1_000_000) / total_conn / 30
    
    # Sort by litrage (anomaly extraction)
    wards.sort(key=lambda x: x["litresPerHousehold"], reverse=True)
    
    # Highest 5 and lowest 5
    top_consumers = wards[:5]
    lowest_consumers = [w for w in wards[-15:] if w["litresPerHousehold"] > 200][-5:]
    lowest_consumers.reverse() # lowest first
    
    ts_content = f"""// AUTO-GENERATED from Water_Consumption_Data_Dec_25_5.csv

export const CITY_WATER_AVG_LPD = {round(avg_lpd)};

export const topConsumingWards = {json.dumps(top_consumers, indent=2)};

export const lowestConsumingWards = {json.dumps(lowest_consumers, indent=2)};
"""

    with open(r"c:\Users\midhu\Downloads\HackKarma\src\data\waterDataset.ts", "w", encoding="utf-8") as f:
        f.write(ts_content)
        
    print(f"Generated src/data/waterDataset.ts | City Avg: {round(avg_lpd)} L/day")

process()
