# Quick Start Guide - Oilseed Yield Optimizer

## Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- A modern web browser

## Installation & Running

### Step 1: Install Dependencies
```bash
cd AIT_G_Spark
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## What You'll See

### Home Page (`/`)
- **Hero Section**: Introduction to the platform with Atmanirbhar Bharat mission
- **Features Grid**: 6 key features including yield prediction, weather insights, market intelligence
- **Impact Metrics**: Statistics showing potential benefits (35% yield increase, 50K+ farmers)
- **Language Toggle**: Switch between English and Hindi

### Dashboard (`/dashboard`)
- **Farm Overview**: Total area, current crop, soil health, yield forecast
- **Yield Trend Chart**: Interactive visualization of predicted vs actual yields
- **Current Weather**: Real-time temperature, humidity, rainfall, wind speed
- **Recent Alerts**: Weather warnings, pest alerts, price changes
- **Market Prices**: Latest market prices vs MSP for various oilseeds
- **Quick Actions**: Shortcuts to weather, soil check, and AI advisory
- **Yield Gap Analysis**: Comparison with regional, national, and global benchmarks

## Key Features Demonstrated

### 1. AI-Powered Recommendations
The platform integrates Google Gemini AI for:
- Crop selection based on soil and weather
- Pest and disease management advice
- Irrigation scheduling
- Fertilizer recommendations
- Market timing strategies

**Location**: `lib/gemini.ts`

### 2. Multilingual Support
- Toggle between English and Hindi
- Complete translations for all UI elements
- Farmer-friendly language

**Location**: `lib/translations.ts`

### 3. Mock Data System
Comprehensive simulated data for:
- Farm details and crop information
- 7-day weather forecasts
- Soil health metrics (NPK, pH, moisture)
- Historical yield data
- Market prices and trends
- Advisory notifications

**Location**: `lib/mockData.ts`

### 4. Responsive Design
- Mobile-first approach
- Works on smartphones, tablets, and desktops
- Touch-friendly interface for farmers in the field

## Testing the Features

### Test Yield Prediction
1. Go to Dashboard
2. View the "Yield Trend" chart showing monthly predictions
3. See the "Yield Gap Analysis" comparing your farm to benchmarks

### Test Weather Integration
1. Dashboard shows current weather conditions
2. Real-time data for temperature, humidity, rainfall, wind
3. Weather alerts displayed in "Recent Alerts" section

### Test Market Intelligence
1. View "Market Prices" card on dashboard
2. See current prices vs MSP (Minimum Support Price)
3. Price trend indicators (up/down/stable)

### Test Language Switching
1. Click the language toggle button (English/हिंदी)
2. Watch entire interface translate instantly
3. No data loss during language change

### Test AI Recommendations (Advanced)
The AI functions in `lib/gemini.ts` can provide:
- `getCropRecommendation()` - Best crops for your soil/weather
- `getPestManagementAdvice()` - Pest control strategies
- `getIrrigationAdvice()` - When and how much to irrigate
- `getMarketingAdvice()` - When to sell your crops
- `getFertilizerRecommendation()` - NPK ratios and timing

## Project Structure

```
AIT_G_Spark/
├── app/
│   ├── page.tsx              # Home page
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   ├── gemini.ts             # AI integration
│   ├── mockData.ts           # Sample data
│   └── translations.ts       # Multilingual content
├── package.json              # Dependencies
├── tailwind.config.ts        # Tailwind configuration
└── README.md                 # Full documentation
```

## Customization

### Change Farm Data
Edit `lib/mockData.ts`:
```typescript
export const mockFarmData: FarmData = {
  name: 'Your Farm Name',
  location: 'Your Location',
  area: 15,  // in acres
  cropType: 'Groundnut',
  // ... other fields
};
```

### Add More Weather Data
Extend the `mockWeatherForecast` array in `lib/mockData.ts`

### Customize Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    600: '#your-color',
    // ... other shades
  }
}
```

## Building for Production

### Build the Application
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## Deploying to Vercel

### Method 1: GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

### Method 2: Vercel CLI
```bash
npm install -g vercel
vercel
```

## Common Issues & Solutions

### Issue: Dependencies not installing
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Port 3000 already in use
**Solution**: 
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: AI recommendations not working
**Solution**: Check internet connection. The Gemini API requires network access.

### Issue: Build errors
**Solution**: 
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Next Steps

### Integrate Real Data
- Connect to weather API (OpenWeatherMap, WeatherAPI)
- Integrate satellite imagery (Sentinel Hub, Google Earth Engine)
- Connect to market price APIs
- Add IoT sensor integration

### Add Authentication
- Implement user login/signup
- Secure farmer data
- Multi-farm management

### Extend Features
- Add crop insurance integration
- Government scheme information
- Expert consultation booking
- Community forum
- Voice input support
- Offline mode with PWA

### Production Considerations
- Move API keys to environment variables
- Add rate limiting
- Implement caching
- Set up monitoring and analytics
- Add error tracking (Sentry)

## Support & Resources

- **Full Documentation**: See `README.md`
- **Translations**: See `lib/translations.ts`
- **Mock Data**: See `lib/mockData.ts`
- **AI Functions**: See `lib/gemini.ts`

## Demo Credentials

This is a prototype - no authentication required.
All data is simulated for demonstration purposes.

## Important Notes

⚠️ **This is a PROTOTYPE** for demonstration purposes
- All data is simulated/mock data
- Gemini AI API key is embedded (move to env vars for production)
- No database - data resets on refresh
- No authentication - add before production use
- Satellite imagery is simulated - integrate real APIs
- Weather data is mock - integrate real weather services

## Performance Tips

1. **Images**: Add actual farm images to `/public` folder
2. **Lazy Loading**: Components are already optimized
3. **Caching**: Consider adding Redis for API responses
4. **CDN**: Vercel automatically provides global CDN

## Testing Checklist

- [ ] Home page loads correctly
- [ ] Dashboard displays all widgets
- [ ] Language switching works
- [ ] Charts render properly
- [ ] Weather data displays
- [ ] Market prices show
- [ ] Alerts appear
- [ ] Responsive on mobile
- [ ] All links work
- [ ] AI integration functional (if online)

## Troubleshooting

### TypeScript Errors
The build is configured to ignore TypeScript errors for rapid prototyping.
For production, fix all type errors.

### CSS Not Loading
Ensure Tailwind is properly configured and `globals.css` is imported in `layout.tsx`

### Components Not Found
Check that paths use `@/` prefix which maps to project root

---

**Ready to transform oilseed farming in India! 🌾**

For questions or issues, refer to the full README.md