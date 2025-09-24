import React from 'react';

const pointTypes = [
  {
    name: "Green Points",
    color: "bg-green-500",
    textColor: "text-green-500",
    description: "For time management and organizational skills",
    icon: "⏱️"
  },
  {
    name: "Blue Points",
    color: "bg-blue-500",
    textColor: "text-blue-500",
    description: "Given as thanks from students to teachers",
    icon: "🙏"
  },
  {
    name: "Brown Points",
    color: "bg-amber-700",
    textColor: "text-amber-700",
    description: "Provided by sponsors for various achievements",
    icon: "🏆"
  },
  {
    name: "Water Points",
    color: "bg-cyan-400",
    textColor: "text-cyan-400",
    description: "Purchasable points for additional rewards",
    icon: "💧"
  },
  {
    name: "Yellow Points",
    color: "bg-yellow-500",
    textColor: "text-yellow-500",
    description: "For generosity and helping fellow students",
    icon: "🤝"
  },
  {
    name: "Purple Points",
    color: "bg-purple-500",
    textColor: "text-purple-500",
    description: "For creativity and innovative thinking",
    icon: "💡"
  }
];

export const PointsSystem: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {pointTypes.map((point, index) => (
        <div 
          key={point.name}
          className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-on-scroll opacity-0 transition-opacity duration-1000"
          style={{ transitionDelay: `${index * 200}ms` }}
        >
          <div className={`h-2 ${point.color}`}></div>
          <div className="p-6">
            <div className="flex items-center mb-4">
              <div className={`h-12 w-12 rounded-full ${point.color} bg-opacity-20 flex items-center justify-center mr-4`}>
                <span className="text-2xl">{point.icon}</span>
              </div>
              <h3 className={`text-xl font-bold ${point.textColor}`}>{point.name}</h3>
            </div>
            <p className="text-gray-600">{point.description}</p>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Example Reward</p>
                  <p className="text-gray-700 font-medium">50 points = Certificate</p>
                </div>
                <div className={`h-10 w-10 rounded-full ${point.color} flex items-center justify-center text-white font-bold`}>
                  50
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};