import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  name: string;
  brand: string;
  image: string;
  rating: number;
  benefits: string[];
  ingredients: string[];
  matchPercentage: number;
}

export function ProductCard({ name, brand, image, rating, benefits, ingredients, matchPercentage }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-0 shadow-lg">
        <div className="relative">
          <img src={image} alt={name} className="w-full h-64 object-cover" />
          <Badge className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0">
            {matchPercentage}% Match
          </Badge>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm text-gray-500">{brand}</p>
              <h3 className="text-xl mt-1">{name}</h3>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Key Benefits</h4>
            <div className="flex flex-wrap gap-2">
              {benefits.map((benefit, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {benefit}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Main Ingredients</h4>
            <p className="text-sm text-gray-600">{ingredients.join(", ")}</p>
          </div>

          <Button className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Product
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
