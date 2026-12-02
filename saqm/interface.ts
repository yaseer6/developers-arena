interface AirQualityReading {
    id: string;

    pm25: number;
    pm10: number;

    co2: number;
    co: number;
    tvoc: number;

    temperature: number;
    humidity: number;

    recordedAt: string;
    receivedAt?: string;
}