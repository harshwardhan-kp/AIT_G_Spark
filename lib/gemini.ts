import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyBhaNIulIwVeq-TMUYX2OsmYlRrFqXcFp8';

const genAI = new GoogleGenerativeAI(API_KEY);

export async function getAIRecommendation(
  prompt: string,
  context?: any
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const fullPrompt = context
      ? `Context: ${JSON.stringify(context)}\n\nQuery: ${prompt}`
      : prompt;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error getting AI recommendation:', error);
    return 'Unable to generate recommendation at this time. Please try again later.';
  }
}

export async function getCropRecommendation(
  soilData: any,
  weatherData: any,
  location: string
): Promise<string> {
  const prompt = `As an agricultural expert, provide crop recommendations for a farmer in ${location} with the following conditions:

Soil Health:
- Nitrogen: ${soilData.nitrogen}%
- Phosphorus: ${soilData.phosphorus}%
- Potassium: ${soilData.potassium}%
- pH: ${soilData.ph}
- Organic Matter: ${soilData.organicMatter}%

Current Weather:
- Temperature: ${weatherData.temperature}°C
- Humidity: ${weatherData.humidity}%
- Rainfall: ${weatherData.rainfall}mm

Provide specific recommendations for:
1. Best oilseed crops to plant
2. Optimal planting time
3. Expected yield potential
4. Soil amendments needed

Keep the response concise and actionable.`;

  return getAIRecommendation(prompt);
}

export async function getPestManagementAdvice(
  cropType: string,
  growthStage: string,
  symptoms: string
): Promise<string> {
  const prompt = `As a plant pathology expert, provide pest and disease management advice for:

Crop: ${cropType}
Growth Stage: ${growthStage}
Symptoms/Concerns: ${symptoms}

Provide:
1. Likely pest/disease identification
2. Immediate action steps
3. Preventive measures
4. Organic and chemical control options

Keep the advice practical and farmer-friendly.`;

  return getAIRecommendation(prompt);
}

export async function getIrrigationAdvice(
  soilMoisture: number,
  weatherForecast: any[],
  cropStage: string
): Promise<string> {
  const prompt = `As an irrigation management expert, provide irrigation advice:

Current Soil Moisture: ${soilMoisture}%
Crop Stage: ${cropStage}
Weather Forecast (next 7 days): ${JSON.stringify(weatherForecast)}

Recommend:
1. Whether to irrigate now
2. How much water to apply
3. Best time of day
4. Frequency for next week

Be specific with measurements and timing.`;

  return getAIRecommendation(prompt);
}

export async function getYieldPredictionInsights(
  historicalData: any[],
  currentFactors: any
): Promise<string> {
  const prompt = `As a crop yield prediction expert, analyze:

Historical Yields: ${JSON.stringify(historicalData)}
Current Factors: ${JSON.stringify(currentFactors)}

Provide insights on:
1. Expected yield this season
2. Key factors affecting yield
3. Actions to maximize yield
4. Risk factors to monitor

Present findings in a clear, data-driven manner.`;

  return getAIRecommendation(prompt);
}

export async function getMarketingAdvice(
  cropType: string,
  currentPrice: number,
  msp: number,
  trendData: any
): Promise<string> {
  const prompt = `As an agricultural marketing expert, advise on:

Crop: ${cropType}
Current Market Price: ₹${currentPrice}/quintal
MSP: ₹${msp}/quintal
Market Trend: ${JSON.stringify(trendData)}

Recommend:
1. Should the farmer sell now or wait?
2. Expected price movement
3. Best selling channels
4. Risk management strategies

Provide practical, actionable advice.`;

  return getAIRecommendation(prompt);
}

export async function getFertilizerRecommendation(
  soilHealth: any,
  cropType: string,
  targetYield: number
): Promise<string> {
  const prompt = `As a soil fertility expert, recommend fertilizer application:

Soil Nutrient Status:
- Nitrogen: ${soilHealth.nitrogen}%
- Phosphorus: ${soilHealth.phosphorus}%
- Potassium: ${soilHealth.potassium}%
- pH: ${soilHealth.ph}

Crop: ${cropType}
Target Yield: ${targetYield} kg/ha

Provide:
1. NPK ratio needed
2. Application quantities and timing
3. Organic alternatives
4. Expected yield improvement

Be specific with dosages and application schedules.`;

  return getAIRecommendation(prompt);
}
