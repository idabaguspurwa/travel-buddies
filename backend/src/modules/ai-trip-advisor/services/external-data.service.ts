import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';

import { TripWithDetails, RAGContext } from '../../../interfaces';

interface WeatherData {
  temperature: number;
  conditions: string;
  humidity: number;
  wind_speed: number;
  forecast: Array<{
    date: string;
    high: number;
    low: number;
    conditions: string;
    precipitation: number;
  }>;
}

interface PlaceData {
  place_id: string;
  name: string;
  address: string;
  rating: number;
  price_level: number;
  types: string[];
  opening_hours: {
    open_now: boolean;
    periods: Array<{
      open: { day: number; time: string };
      close: { day: number; time: string };
    }>;
  };
  photos: Array<{
    photo_reference: string;
    width: number;
    height: number;
  }>;
  reviews: Array<{
    rating: number;
    text: string;
    time: number;
  }>;
}

interface ExchangeRateData {
  base_currency: string;
  target_currency: string;
  rate: number;
  last_updated: string;
}

@Injectable()
export class ExternalDataService {
  private readonly logger = new Logger(ExternalDataService.name);
  private readonly googlePlacesApiKey: string;
  private readonly weatherApiKey: string;
  private readonly exchangeRateApiKey: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {
    this.googlePlacesApiKey = this.configService.get<string>('GOOGLE_PLACES_API_KEY') || '';
    this.weatherApiKey = this.configService.get<string>('WEATHER_API_KEY') || '';
    this.exchangeRateApiKey = this.configService.get<string>('EXCHANGE_RATE_API_KEY') || '';

    if (!this.googlePlacesApiKey) {
      this.logger.warn('Google Places API key not configured');
    }
    if (!this.weatherApiKey) {
      this.logger.warn('Weather API key not configured');
    }
    if (!this.exchangeRateApiKey) {
      this.logger.warn('Exchange Rate API key not configured');
    }
  }

  async enrichContext(trip: TripWithDetails, context: RAGContext): Promise<any> {
    const enrichedData: any = {};

    try {
      // Get weather data for trip destination
      if (this.weatherApiKey) {
        enrichedData.weather = await this.getWeatherData(trip.destination);
      }

      // Get exchange rate data if currency conversion needed
      if (this.exchangeRateApiKey && trip.currency !== 'USD') {
        enrichedData.exchangeRates = await this.getExchangeRateData('USD', trip.currency);
      }

      // Get nearby places based on trip preferences
      if (this.googlePlacesApiKey && context.userPreferences.length > 0) {
        enrichedData.places = await this.getNearbyPlaces(trip.destination, context.userPreferences);
      }

      this.logger.log(`Enriched context with ${Object.keys(enrichedData).length} external data sources`);
      return enrichedData;
    } catch (error) {
      this.logger.error(`Error enriching context: ${error.message}`, error.stack);
      return {};
    }
  }

  async getCategorySpecificData(
    trip: TripWithDetails,
    category: string,
    context: RAGContext,
  ): Promise<any> {
    try {
      const categoryData: any = {};

      switch (category) {
        case 'accommodation':
          if (this.googlePlacesApiKey) {
            categoryData.accommodations = await this.searchAccommodations(trip.destination);
          }
          break;

        case 'food':
          if (this.googlePlacesApiKey) {
            categoryData.restaurants = await this.searchRestaurants(trip.destination, context.userPreferences);
          }
          break;

        case 'activities':
          if (this.googlePlacesApiKey) {
            categoryData.attractions = await this.searchAttractions(trip.destination);
          }
          break;

        case 'transportation':
          if (this.googlePlacesApiKey) {
            categoryData.transportation = await this.getTransportationOptions(trip.destination);
          }
          break;

        case 'shopping':
          if (this.googlePlacesApiKey) {
            categoryData.shopping = await this.searchShoppingAreas(trip.destination);
          }
          break;

        default:
          // Get general places data
          if (this.googlePlacesApiKey) {
            categoryData.places = await this.getNearbyPlaces(trip.destination, context.userPreferences);
          }
      }

      // Add weather data for activity planning
      if (this.weatherApiKey && (category === 'activities' || category === 'transportation')) {
        categoryData.weather = await this.getWeatherData(trip.destination);
      }

      return categoryData;
    } catch (error) {
      this.logger.error(`Error getting category-specific data for ${category}: ${error.message}`, error.stack);
      return {};
    }
  }

  async getWeatherData(location: string): Promise<WeatherData | null> {
    try {
      if (!this.weatherApiKey) {
        return this.getMockWeatherData(location);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use a weather API like OpenWeatherMap
      const mockData = this.getMockWeatherData(location);
      this.logger.log(`Retrieved weather data for ${location}`);
      return mockData;
    } catch (error) {
      this.logger.error(`Error getting weather data for ${location}: ${error.message}`, error.stack);
      return null;
    }
  }

  async getNearbyPlaces(location: string, preferences: string[]): Promise<PlaceData[]> {
    try {
      if (!this.googlePlacesApiKey) {
        return this.getMockPlaces(location, preferences);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use Google Places API
      const mockPlaces = this.getMockPlaces(location, preferences);
      this.logger.log(`Retrieved ${mockPlaces.length} places for ${location}`);
      return mockPlaces;
    } catch (error) {
      this.logger.error(`Error getting nearby places for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async searchAccommodations(location: string): Promise<PlaceData[]> {
    try {
      if (!this.googlePlacesApiKey) {
        return this.getMockAccommodations(location);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use Google Places API with lodging filter
      const mockAccommodations = this.getMockAccommodations(location);
      this.logger.log(`Retrieved ${mockAccommodations.length} accommodations for ${location}`);
      return mockAccommodations;
    } catch (error) {
      this.logger.error(`Error searching accommodations for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async searchRestaurants(location: string, preferences: string[]): Promise<PlaceData[]> {
    try {
      if (!this.googlePlacesApiKey) {
        return this.getMockRestaurants(location, preferences);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use Google Places API with restaurant filter
      const mockRestaurants = this.getMockRestaurants(location, preferences);
      this.logger.log(`Retrieved ${mockRestaurants.length} restaurants for ${location}`);
      return mockRestaurants;
    } catch (error) {
      this.logger.error(`Error searching restaurants for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async searchAttractions(location: string): Promise<PlaceData[]> {
    try {
      if (!this.googlePlacesApiKey) {
        return this.getMockAttractions(location);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use Google Places API with tourist_attraction filter
      const mockAttractions = this.getMockAttractions(location);
      this.logger.log(`Retrieved ${mockAttractions.length} attractions for ${location}`);
      return mockAttractions;
    } catch (error) {
      this.logger.error(`Error searching attractions for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async getTransportationOptions(location: string): Promise<any[]> {
    try {
      // Mock transportation options
      const mockTransportation = [
        {
          type: 'public_transport',
          name: 'City Bus System',
          description: 'Comprehensive bus network covering all major attractions',
          cost_per_day: 5,
          coverage: 'city_wide',
          operating_hours: '6:00 AM - 11:00 PM',
        },
        {
          type: 'taxi',
          name: 'Local Taxi Services',
          description: 'Metered taxis available throughout the city',
          cost_per_km: 2.5,
          availability: '24/7',
          booking_methods: ['street_hail', 'phone', 'app'],
        },
        {
          type: 'bike_rental',
          name: 'City Bike Rental',
          description: 'Bike-sharing stations throughout the city center',
          cost_per_hour: 3,
          stations_count: 25,
          operating_hours: '24/7',
        },
        {
          type: 'ride_sharing',
          name: 'Ride Sharing Apps',
          description: 'Uber, Lyft, and local alternatives available',
          cost_base: 3,
          cost_per_km: 1.8,
          availability: '24/7',
        },
      ];

      this.logger.log(`Retrieved ${mockTransportation.length} transportation options for ${location}`);
      return mockTransportation;
    } catch (error) {
      this.logger.error(`Error getting transportation options for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async searchShoppingAreas(location: string): Promise<PlaceData[]> {
    try {
      if (!this.googlePlacesApiKey) {
        return this.getMockShoppingAreas(location);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use Google Places API with shopping_mall filter
      const mockShopping = this.getMockShoppingAreas(location);
      this.logger.log(`Retrieved ${mockShopping.length} shopping areas for ${location}`);
      return mockShopping;
    } catch (error) {
      this.logger.error(`Error searching shopping areas for ${location}: ${error.message}`, error.stack);
      return [];
    }
  }

  async getExchangeRateData(baseCurrency: string, targetCurrency: string): Promise<ExchangeRateData | null> {
    try {
      if (!this.exchangeRateApiKey) {
        return this.getMockExchangeRate(baseCurrency, targetCurrency);
      }

      // This is a placeholder implementation
      // In a real implementation, you would use an exchange rate API
      const mockRate = this.getMockExchangeRate(baseCurrency, targetCurrency);
      this.logger.log(`Retrieved exchange rate ${baseCurrency} to ${targetCurrency}`);
      return mockRate;
    } catch (error) {
      this.logger.error(`Error getting exchange rate for ${baseCurrency} to ${targetCurrency}: ${error.message}`, error.stack);
      return null;
    }
  }

  async isHealthy(): Promise<boolean> {
    const checks = [
      this.googlePlacesApiKey ? this.testGooglePlacesAPI() : Promise.resolve(false),
      this.weatherApiKey ? this.testWeatherAPI() : Promise.resolve(false),
      this.exchangeRateApiKey ? this.testExchangeRateAPI() : Promise.resolve(false),
    ];

    try {
      const results = await Promise.allSettled(checks);
      return results.some(result => result.status === 'fulfilled' && result.value === true);
    } catch (error) {
      this.logger.error(`Health check failed: ${error.message}`);
      return false;
    }
  }

  // Private helper methods for mock data and API testing
  private async testGooglePlacesAPI(): Promise<boolean> {
    // Placeholder for actual API health check
    return true;
  }

  private async testWeatherAPI(): Promise<boolean> {
    // Placeholder for actual API health check
    return true;
  }

  private async testExchangeRateAPI(): Promise<boolean> {
    // Placeholder for actual API health check
    return true;
  }

  private getMockWeatherData(location: string): WeatherData {
    return {
      temperature: 22,
      conditions: 'Partly Cloudy',
      humidity: 65,
      wind_speed: 12,
      forecast: [
        {
          date: new Date().toISOString().split('T')[0],
          high: 25,
          low: 18,
          conditions: 'Partly Cloudy',
          precipitation: 20,
        },
        {
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          high: 27,
          low: 19,
          conditions: 'Sunny',
          precipitation: 10,
        },
        {
          date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
          high: 23,
          low: 17,
          conditions: 'Light Rain',
          precipitation: 60,
        },
      ],
    };
  }

  private getMockPlaces(location: string, preferences: string[]): PlaceData[] {
    return [
      {
        place_id: 'mock_place_1',
        name: 'Central City Park',
        address: '123 Main St, City Center',
        rating: 4.5,
        price_level: 1,
        types: ['park', 'tourist_attraction'],
        opening_hours: {
          open_now: true,
          periods: [{
            open: { day: 0, time: '0600' },
            close: { day: 0, time: '2200' }
          }],
        },
        photos: [],
        reviews: [{
          rating: 5,
          text: 'Beautiful park in the heart of the city',
          time: Date.now() - 86400000,
        }],
      },
      {
        place_id: 'mock_place_2',
        name: 'Historic Museum',
        address: '456 Culture Ave',
        rating: 4.7,
        price_level: 2,
        types: ['museum', 'tourist_attraction'],
        opening_hours: {
          open_now: true,
          periods: [{
            open: { day: 1, time: '0900' },
            close: { day: 1, time: '1800' }
          }],
        },
        photos: [],
        reviews: [{
          rating: 4,
          text: 'Great exhibits and knowledgeable staff',
          time: Date.now() - 172800000,
        }],
      },
    ];
  }

  private getMockAccommodations(location: string): PlaceData[] {
    return [
      {
        place_id: 'mock_hotel_1',
        name: 'City Center Hotel',
        address: '789 Hotel Street',
        rating: 4.2,
        price_level: 3,
        types: ['lodging', 'hotel'],
        opening_hours: {
          open_now: true,
          periods: [],
        },
        photos: [],
        reviews: [{
          rating: 4,
          text: 'Great location and comfortable rooms',
          time: Date.now() - 259200000,
        }],
      },
    ];
  }

  private getMockRestaurants(location: string, preferences: string[]): PlaceData[] {
    return [
      {
        place_id: 'mock_restaurant_1',
        name: 'Local Cuisine Restaurant',
        address: '321 Food Street',
        rating: 4.6,
        price_level: 2,
        types: ['restaurant', 'food'],
        opening_hours: {
          open_now: true,
          periods: [{
            open: { day: 1, time: '1100' },
            close: { day: 1, time: '2300' }
          }],
        },
        photos: [],
        reviews: [{
          rating: 5,
          text: 'Authentic local dishes, excellent service',
          time: Date.now() - 86400000,
        }],
      },
    ];
  }

  private getMockAttractions(location: string): PlaceData[] {
    return [
      {
        place_id: 'mock_attraction_1',
        name: 'City Tower',
        address: '555 Viewpoint Road',
        rating: 4.8,
        price_level: 2,
        types: ['tourist_attraction', 'point_of_interest'],
        opening_hours: {
          open_now: true,
          periods: [{
            open: { day: 1, time: '0900' },
            close: { day: 1, time: '2000' }
          }],
        },
        photos: [],
        reviews: [{
          rating: 5,
          text: 'Amazing views from the top!',
          time: Date.now() - 172800000,
        }],
      },
    ];
  }

  private getMockShoppingAreas(location: string): PlaceData[] {
    return [
      {
        place_id: 'mock_shopping_1',
        name: 'Central Market',
        address: '888 Market Plaza',
        rating: 4.3,
        price_level: 1,
        types: ['shopping_mall', 'store'],
        opening_hours: {
          open_now: true,
          periods: [{
            open: { day: 1, time: '0800' },
            close: { day: 1, time: '2100' }
          }],
        },
        photos: [],
        reviews: [{
          rating: 4,
          text: 'Great local products and souvenirs',
          time: Date.now() - 345600000,
        }],
      },
    ];
  }

  private getMockExchangeRate(baseCurrency: string, targetCurrency: string): ExchangeRateData {
    const mockRates: Record<string, number> = {
      'USD-EUR': 0.85,
      'USD-GBP': 0.73,
      'USD-JPY': 110.5,
      'USD-CAD': 1.25,
      'USD-AUD': 1.35,
      'EUR-USD': 1.18,
      'GBP-USD': 1.37,
      'JPY-USD': 0.0091,
      'CAD-USD': 0.80,
      'AUD-USD': 0.74,
    };

    const key = `${baseCurrency}-${targetCurrency}`;
    const rate = mockRates[key] || 1.0;

    return {
      base_currency: baseCurrency,
      target_currency: targetCurrency,
      rate: rate,
      last_updated: new Date().toISOString(),
    };
  }
}