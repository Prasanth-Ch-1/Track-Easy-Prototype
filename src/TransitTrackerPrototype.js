import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Users, Play, Square, AlertTriangle, Navigation, Bus } from 'lucide-react';

const TransitTrackerPrototype = () => {
  const [buses, setBuses] = useState({
    'PB-12-A-1234': {
      id: 'PB-12-A-1234',
      route: 'City Center ↔ Railway Station',
      driver: 'Rajesh Kumar',
      phone: '+91-98765-43210',
      currentLocation: 'Main Square',
      nextStop: 'Railway Station',
      passengers: 28,
      status: 'on_duty',
      lat: 30.3398,
      lng: 76.3869,
      speed: 35,
      lastUpdate: new Date(),
      earnings: 450
    },
    'PB-15-B-2341': {
      id: 'PB-15-B-2341',
      route: 'Mall Road ↔ University',
      driver: 'Gurpreet Singh',
      phone: '+91-98765-43211',
      currentLocation: 'Mall Road',
      nextStop: 'University Gate',
      passengers: 22,
      status: 'on_duty',
      lat: 30.3299,
      lng: 76.3769,
      speed: 42,
      lastUpdate: new Date(),
      earnings: 380
    },
    'PB-18-C-5678': {
      id: 'PB-18-C-5678',
      route: 'Bus Stand ↔ Airport',
      driver: 'Simran Kaur',
      phone: '+91-98765-43212',
      currentLocation: 'Bus Stand',
      nextStop: 'Airport Terminal',
      passengers: 15,
      status: 'off_duty',
      lat: 30.3198,
      lng: 76.3669,
      speed: 0,
      lastUpdate: new Date(),
      earnings: 0
    }
  });

  const [selectedView, setSelectedView] = useState('driver');
  const [selectedBus, setSelectedBus] = useState('PB-12-A-1234');
  const [notifications, setNotifications] = useState([]);
  const [showMap, setShowMap] = useState(false);
  const [selectedMapBus, setSelectedMapBus] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prevBuses => {
        const updatedBuses = { ...prevBuses };
        Object.keys(updatedBuses).forEach(busId => {
          if (updatedBuses[busId].status === 'on_duty') {
            updatedBuses[busId].lat += (Math.random() - 0.5) * 0.002;
            updatedBuses[busId].lng += (Math.random() - 0.5) * 0.002;
            updatedBuses[busId].lastUpdate = new Date();
            
            if (Math.random() < 0.4) {
              const change = Math.random() > 0.6 ? 1 : -1;
              updatedBuses[busId].passengers = Math.max(0, Math.min(50, updatedBuses[busId].passengers + change));
            }
            
            updatedBuses[busId].earnings += Math.floor(Math.random() * 15);
          }
        });
        return updatedBuses;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentBus = buses[selectedBus];

  const DriverApp = () => {
    const updatePassengerCount = (change) => {
      setBuses(prev => ({
        ...prev,
        [selectedBus]: {
          ...prev[selectedBus],
          passengers: Math.max(0, Math.min(50, prev[selectedBus].passengers + change))
        }
      }));
    };

    const toggleShift = () => {
      setBuses(prev => ({
        ...prev,
        [selectedBus]: {
          ...prev[selectedBus],
          status: prev[selectedBus].status === 'on_duty' ? 'off_duty' : 'on_duty',
          earnings: prev[selectedBus].status === 'off_duty' ? 0 : prev[selectedBus].earnings
        }
      }));
    };

    const reportEmergency = () => {
      const newNotification = {
        id: Date.now(),
        type: 'emergency',
        message: `🚨 EMERGENCY: Bus ${currentBus.id} reported breakdown at ${currentBus.currentLocation}`,
        time: new Date().toLocaleTimeString()
      };
      setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      alert('🚨 Emergency Alert Sent!\n\nControl room has been notified.\nHelp is on the way.');
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-blue-200 p-6 mb-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bus className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">🚌 Driver App</h2>
              <p className="text-gray-600">Real-Time GPS Tracking</p>
              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                <div className="flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  <span className="text-sm font-medium text-green-700">System Online</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-blue-200 p-6 mb-6">
            <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl p-4">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-blue-200 last:border-b-0">
                    <td className="py-3 text-gray-600 font-medium">👨‍✈️ Driver</td>
                    <td className="py-3 text-right font-bold text-gray-800">{currentBus.driver}</td>
                  </tr>
                  <tr className="border-b border-blue-200 last:border-b-0">
                    <td className="py-3 text-gray-600 font-medium">🚌 Bus</td>
                    <td className="py-3 text-right font-bold text-gray-800">{currentBus.id}</td>
                  </tr>
                  <tr className="border-b border-blue-200 last:border-b-0">
                    <td className="py-3 text-gray-600 font-medium">🛣️ Route</td>
                    <td className="py-3 text-right font-bold text-gray-800 text-sm">{currentBus.route}</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-gray-600 font-medium">💰 Earnings</td>
                    <td className="py-3 text-right font-bold text-green-600">₹{currentBus.earnings}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-blue-200 p-6 mb-6">
            <div className="text-center">
              <div className="mb-6">
                <span className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-bold border-2 shadow-lg ${
                  currentBus.status === 'on_duty' 
                    ? 'bg-gradient-to-r from-green-400 to-green-500 text-white border-green-400 shadow-green-200' 
                    : 'bg-gradient-to-r from-red-400 to-red-500 text-white border-red-400 shadow-red-200'
                }`}>
                  {currentBus.status === 'on_duty' ? '🟢 ON DUTY' : '🔴 OFF DUTY'}
                </span>
              </div>
              <button
                onClick={toggleShift}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg ${
                  currentBus.status === 'on_duty'
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-red-200'
                    : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-200'
                }`}
              >
                {currentBus.status === 'on_duty' ? (
                  <>
                    <Square className="inline mr-2" size={20} /> END SHIFT
                  </>
                ) : (
                  <>
                    <Play className="inline mr-2" size={20} /> START SHIFT
                  </>
                )}
              </button>
            </div>
          </div>

          {currentBus.status === 'on_duty' && (
            <>
              <div className="bg-white rounded-2xl shadow-xl border border-blue-200 p-6 mb-6">
                <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                    <MapPin className="mr-2 text-blue-500" size={20} />
                    Location Status
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 font-medium">📍 Current</span>
                      <span className="font-bold text-gray-800">{currentBus.currentLocation}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 font-medium">🎯 Next Stop</span>
                      <span className="font-bold text-green-600 flex items-center">
                        <Navigation className="mr-1" size={14} />
                        {currentBus.nextStop}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 font-medium">⚡ Speed</span>
                      <span className="font-bold text-blue-600">{currentBus.speed} km/h</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl border border-green-200 p-6">
                <div className="bg-gradient-to-r from-green-100 to-green-50 rounded-xl p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                    <span className="font-bold text-green-700">GPS Tracking Active</span>
                  </div>
                  <p className="text-sm text-green-600">
                    Last update: {currentBus.lastUpdate.toLocaleTimeString()}
                  </p>
                  <div className="mt-3 text-xs text-gray-500">
                    📡 Signal Strength: Excellent | 🔋 Battery Optimized
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const PassengerApp = () => {
    const calculateETA = (bus) => {
      const baseTime = Math.floor(Math.random() * 15) + 3;
      return baseTime;
    };

    const getCrowdingLevel = (passengers) => {
      if (passengers < 15) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-300' };
      if (passengers < 30) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-300' };
      return { level: 'High', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-300' };
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-green-200 p-6 mb-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bus className="text-white" size={40} />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">🚌 Track Easy</h2>
              <p className="text-gray-600">Real-Time Bus Information</p>
              <div className="bg-green-50 rounded-lg p-3 mt-4 inline-block">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  <span className="text-sm font-medium text-green-700">Live Tracking Active</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-green-200 p-6 mb-8 max-w-md mx-auto">
            <h3 className="font-bold text-gray-800 mb-4 text-center">📍 Plan Your Journey</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-4 hover:border-blue-400 transition-colors">
                <div className="flex items-center">
                  <MapPin className="text-blue-500 mr-3" size={24} />
                  <input
                    type="text"
                    placeholder="From: Current Location"
                    className="bg-transparent outline-none w-full text-lg font-medium placeholder-gray-500"
                  />
                </div>
              </div>
              <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-4 hover:border-red-400 transition-colors">
                <div className="flex items-center">
                  <Navigation className="text-red-500 mr-3" size={24} />
                  <input
                    type="text"
                    placeholder="To: Select Destination"
                    className="bg-transparent outline-none w-full text-lg font-medium placeholder-gray-500"
                  />
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105">
                🔍 Find Buses
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-green-200 p-6">
            <h3 className="font-bold text-gray-800 mb-6 text-center text-2xl flex items-center justify-center">
              <Bus className="mr-3 text-green-600" size={32} />
              Live Buses Near You
            </h3>
            
            <div className="space-y-4">
              {Object.values(buses).map((bus) => {
                const eta = calculateETA(bus);
                const crowding = getCrowdingLevel(bus.passengers);
                
                return (
                  <div key={bus.id} className={`border-2 rounded-xl p-6 transition-all hover:scale-102 hover:shadow-lg ${
                    bus.status === 'on_duty' ? 'border-green-300 bg-gradient-to-r from-green-50 to-white' : 'border-gray-300 bg-gray-50'
                  }`}>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div className="md:col-span-1">
                        <h4 className="font-bold text-xl text-gray-800">{bus.id}</h4>
                        <p className="text-gray-600 mb-2">{bus.route}</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold border-2 ${
                          bus.status === 'on_duty' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300'
                        }`}>
                          {bus.status === 'on_duty' ? '✅ LIVE' : '❌ OFFLINE'}
                        </span>
                      </div>
                      
                      <div className="text-center">
                        {bus.status === 'on_duty' ? (
                          <div>
                            <div className="flex items-center justify-center mb-2">
                              <MapPin className="text-blue-500 mr-2" size={20} />
                              <span className="font-bold text-gray-800">{bus.currentLocation}</span>
                            </div>
                            <div className="text-gray-600 text-sm">
                              🎯 Next: {bus.nextStop}
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400 font-medium">Bus Offline</span>
                        )}
                      </div>

                      <div className="text-center">
                        {bus.status === 'on_duty' ? (
                          <div>
                            <div className="flex items-center justify-center mb-2">
                              <Clock className="text-green-500 mr-2" size={24} />
                              <span className="text-3xl font-bold text-green-600">{eta}</span>
                              <span className="text-lg text-gray-600 ml-1">mins</span>
                            </div>
                            <div className="text-sm text-gray-500">
                              Arrives: {new Date(Date.now() + eta * 60000).toLocaleTimeString().slice(0, 5)}
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xl">--</span>
                        )}
                      </div>

                      <div className="text-center">
                        {bus.status === 'on_duty' ? (
                          <div>
                            <div className="flex items-center justify-center mb-3">
                              <Users className="text-purple-500 mr-2" size={20} />
                              <span className="font-bold text-xl">{bus.passengers}</span>
                              <span className="text-gray-500 ml-1">/50</span>
                            </div>
                            <span className={`inline-block px-3 py-2 rounded-full text-sm font-bold border-2 ${crowding.bg} ${crowding.color} ${crowding.border}`}>
                              {crowding.level} Crowding
                            </span>
                            <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                              <div 
                                className="bg-purple-500 h-3 rounded-full transition-all duration-500" 
                                style={{width: `${(bus.passengers / 50) * 100}%`}}
                              ></div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400">--</span>
                        )}
                      </div>

                      <div className="text-center">
                        {bus.status === 'on_duty' ? (
                          <button 
                            onClick={() => {
                              setSelectedMapBus(bus);
                              setShowMap(true);
                            }}
                            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
                          >
                            📍 TRACK LIVE
                          </button>
                        ) : (
                          <button disabled className="bg-gray-300 text-gray-500 py-3 px-6 rounded-xl font-bold cursor-not-allowed">
                            Bus Offline
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">
                {Object.values(buses).filter(bus => bus.status === 'on_duty').length}
              </div>
              <div className="text-gray-600 text-sm">Buses Online</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-green-200">
              <div className="text-2xl font-bold text-green-600">
                {Object.values(buses).reduce((sum, bus) => sum + bus.passengers, 0)}
              </div>
              <div className="text-gray-600 text-sm">Total Passengers</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-yellow-200">
              <div className="text-2xl font-bold text-yellow-600">98.5%</div>
              <div className="text-gray-600 text-sm">GPS Accuracy</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">5-8</div>
              <div className="text-gray-600 text-sm">Avg Wait (mins)</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg border-b-2 border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto p-4">
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-2">
              🚌 TRACK EASY - Live Prototype
            </h1>
            <p className="text-gray-600">Real-Time Bus Monitoring System for Small Cities</p>
          </div>
          <div className="flex justify-center space-x-2">
            <button
              onClick={() => setSelectedView('driver')}
              className={`px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 ${
                selectedView === 'driver'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              👨‍✈️ Driver App
            </button>
            <button
              onClick={() => setSelectedView('passenger')}
              className={`px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 ${
                selectedView === 'passenger'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              👥 Passenger App
            </button>
          </div>
        </div>

        {selectedView === 'driver' && (
          <div className="bg-blue-50 border-t border-blue-200 p-4">
            <div className="max-w-md mx-auto">
              <label className="block text-sm font-bold text-gray-700 mb-2 text-center">
                🚌 Select Bus for Demo:
              </label>
              <select
                value={selectedBus}
                onChange={(e) => setSelectedBus(e.target.value)}
                className="w-full p-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium bg-white"
              >
                {Object.values(buses).map((bus) => (
                  <option key={bus.id} value={bus.id}>
                    {bus.id} - {bus.driver} ({bus.route})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {selectedView === 'driver' && <DriverApp />}
      {selectedView === 'passenger' && <PassengerApp />}

      {/* Simple Map Modal */}
      {showMap && selectedMapBus && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">🗺️ Live Bus Tracking</h3>
                <p className="text-blue-100">Bus: {selectedMapBus.id} - {selectedMapBus.route}</p>
              </div>
              <button 
                onClick={() => setShowMap(false)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-colors"
              >
                <span className="text-2xl">✕</span>
              </button>
            </div>
            
            <div className="p-6">
              {/* Simulated Map */}
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-6 h-96 relative overflow-hidden border-2 border-gray-200">
                {/* Map Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-8 grid-rows-6 h-full gap-1">
                    {Array.from({length: 48}).map((_, i) => (
                      <div key={i} className="bg-gray-300 rounded"></div>
                    ))}
                  </div>
                </div>
                
                {/* Route Line */}
                <svg className="absolute inset-0 w-full h-full">
                  <path
                    d="M 50,200 Q 200,100 350,200 Q 500,300 650,200"
                    stroke="#3B82F6"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                    className="animate-pulse"
                  />
                </svg>
                
                {/* Bus Icon with Animation */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out"
                  style={{
                    left: `${30 + (Math.sin(Date.now() / 2000) * 20)}%`,
                    top: `${50 + (Math.cos(Date.now() / 2000) * 10)}%`
                  }}
                >
                  <div className="bg-blue-600 text-white p-3 rounded-full shadow-lg animate-bounce">
                    <Bus size={24} />
                  </div>
                  <div className="bg-white rounded-lg shadow-lg p-2 mt-2 text-center min-w-max">
                    <div className="font-bold text-sm text-blue-600">{selectedMapBus.id}</div>
                    <div className="text-xs text-gray-600">{selectedMapBus.currentLocation}</div>
                  </div>
                </div>
                
                {/* Bus Stops */}
                <div className="absolute top-12 left-12 bg-green-500 w-4 h-4 rounded-full shadow-lg"></div>
                <div className="absolute top-16 left-16 text-xs font-bold text-green-700 bg-white px-2 py-1 rounded shadow">City Center</div>
                
                <div className="absolute top-32 right-20 bg-green-500 w-4 h-4 rounded-full shadow-lg"></div>
                <div className="absolute top-28 right-12 text-xs font-bold text-green-700 bg-white px-2 py-1 rounded shadow">Mall Road</div>
                
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-red-500 w-4 h-4 rounded-full shadow-lg"></div>
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-xs font-bold text-red-700 bg-white px-2 py-1 rounded shadow">Railway Station</div>
                
                {/* Live Updates Indicator */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm font-medium text-green-700">Live Tracking</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Updated: {new Date().toLocaleTimeString()}
                  </div>
                </div>
                
                {/* Speed and Info */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-blue-600">{selectedMapBus.speed}</div>
                      <div className="text-xs text-gray-600">km/h</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">{selectedMapBus.passengers}</div>
                      <div className="text-xs text-gray-600">passengers</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Bus Info Panel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <div className="text-sm text-blue-600 font-medium">Current Location</div>
                  <div className="text-lg font-bold text-blue-800">{selectedMapBus.currentLocation}</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-sm text-green-600 font-medium">Next Stop</div>
                  <div className="text-lg font-bold text-green-800">{selectedMapBus.nextStop}</div>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                  <div className="text-sm text-purple-600 font-medium">ETA</div>
                  <div className="text-lg font-bold text-purple-800">{Math.floor(Math.random() * 10) + 3} mins</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 right-4 bg-white rounded-xl shadow-2xl border-2 border-yellow-300 p-4 max-w-sm">
        <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-lg p-3">
          <h3 className="font-bold text-yellow-800 mb-2">🎯 Live Demo Features:</h3>
          <ul className="text-yellow-700 text-sm space-y-1">
            <li>• <strong>Real-time updates</strong> every 4 seconds</li>
            <li>• <strong>Interactive buttons</strong> - try them!</li>
            <li>• <strong>Live passenger counting</strong></li>
            <li>• <strong>Emergency alerts</strong> system</li>
            <li>• <strong>Professional UI/UX</strong> design</li>
          </ul>
          <div className="mt-3 text-center">
            <div className="bg-green-500 w-3 h-3 rounded-full inline-block animate-pulse mr-2"></div>
            <span className="text-xs font-medium text-green-700">System Active</span>
          </div>
        </div>
      </div>

      {notifications.length > 0 && (
        <div className="fixed top-20 right-4 space-y-2 z-20">
          {notifications.slice(0, 3).map((notification) => (
            <div key={notification.id} className="bg-red-500 text-white p-3 rounded-lg shadow-lg max-w-sm animate-pulse">
              <div className="font-bold text-sm">{notification.message}</div>
              <div className="text-xs opacity-90">{notification.time}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransitTrackerPrototype;