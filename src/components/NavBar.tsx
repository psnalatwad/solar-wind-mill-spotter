
import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, Search } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const NavBar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-border sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-primary">
          <Wind className="h-6 w-6" />
          <span>WindTracker</span>
        </Link>
        
        <div className="hidden md:flex items-center relative w-1/3">
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Input 
            className="pl-10" 
            placeholder="Search locations..." 
            type="search" 
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Link to="/map" className="text-sm font-medium hover:text-primary transition-colors">
            Map
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
            About
          </Link>
          <Button size="sm" className="hidden sm:inline-flex">
            Add Location
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
