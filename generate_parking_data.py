import json
import random

def generate_parking_data():
    districts = [
        "三民區", "左營區", "前鎮區", "苓雅區", "鳳山區", 
        "鼓山區", "新興區", "楠梓區", "小港區", "前金區",
        "鹽埕區", "大寮區", "岡山區", "仁武區", "橋頭區"
    ]
    
    # Types of parking lots
    types = ["立體停車場", "平面停車場", "地下停車場"]
    
    data = []
    
    # Generate some realistic quantity of parking lots for each district
    for idx, district in enumerate(districts):
        # Districts early in the list get more parking lots logically (city centers)
        base_count = max(5, 30 - idx * 2) 
        lot_count = random.randint(base_count, base_count + 15)
        
        for i in range(lot_count):
            lot_type = random.choice(types)
            total_spots = random.randint(30, 300)
            available_spots = random.randint(0, total_spots)
            
            parking_lot = {
                "id": f"KCG-P-{random.randint(10000, 99999)}",
                "name": f"{district}公有{lot_type}{i+1}",
                "district": district,
                "type": lot_type,
                "total_spots": total_spots,
                "available_spots": available_spots,
                "charge_info": f"每小時 {random.choice([10, 20, 30, 40])} 元"
            }
            data.append(parking_lot)
            
    # Save to JSON
    output_filename = r"D:\BH\PAN\parking_data.json"
    with open(output_filename, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

    print(f"Success generated: {output_filename} (Count {len(data)})")

if __name__ == "__main__":
    generate_parking_data()
