
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search as SearchIcon, Filter, Calendar, ChevronDown } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import UniversityDetailsDialog from '@/components/UniversityDetailsDialog';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedField, setSelectedField] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [gpaRange, setGpaRange] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const navigate = useNavigate();

  const mockResults = [
    {
      id: 1,
      name: "Harvard University",
      type: "University",
      location: "Cambridge, MA, USA",
      fitScore: 95,
      deadline: "Dec 15, 2024",
      tuition: "$56,000/year",
      acceptance: "3.4%",
      field: "Computer Science",
      description: "World-renowned research university with cutting-edge programs in technology and innovation."
    },
    {
      id: 2,
      name: "Gates Cambridge Scholarship",
      type: "Scholarship",
      location: "Cambridge, UK",
      fitScore: 89,
      deadline: "Oct 12, 2024",
      amount: "Full funding",
      field: "Any Field",
      description: "Prestigious scholarship for outstanding students from outside the UK pursuing graduate study."
    },
    {
      id: 3,
      name: "MIT",
      type: "University",
      location: "Cambridge, MA, USA",
      fitScore: 92,
      deadline: "Jan 1, 2025",
      tuition: "$59,750/year",
      acceptance: "4.1%",
      field: "Engineering",
      description: "Leading institution for engineering, technology, and scientific research."
    },
    {
      id: 4,
      name: "Fulbright Foreign Student Program",
      type: "Scholarship",
      location: "USA",
      fitScore: 87,
      deadline: "Oct 15, 2024",
      amount: "Full funding + stipend",
      field: "Various",
      description: "Enables graduate students, young professionals and artists from abroad to study in the United States."
    }
  ];

  const handleViewDetails = (result: any) => {
    console.log('View Details clicked for:', result.name);
    setSelectedUniversity(result);
    setIsDetailsOpen(true);
  };

  const handleSave = (result: any) => {
    console.log('Save clicked for:', result.name);
    toast({
      title: "Saved",
      description: `${result.name} has been saved to your favorites`,
    });
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedUniversity(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Explore Scholarships & Universities
          </h1>
          <p className="text-gray-600">
            Use our advanced filters to find opportunities that match your profile
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Input */}
            <div className="lg:col-span-2">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search universities, scholarships, programs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-gray-200 focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Field of Study */}
            <Select value={selectedField} onValueChange={setSelectedField}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Field of Study" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="computer-science">Computer Science</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="medicine">Medicine</SelectItem>
                <SelectItem value="arts">Arts & Humanities</SelectItem>
              </SelectContent>
            </Select>

            {/* Country */}
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usa">United States</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
                <SelectItem value="canada">Canada</SelectItem>
                <SelectItem value="australia">Australia</SelectItem>
                <SelectItem value="germany">Germany</SelectItem>
              </SelectContent>
            </Select>

            {/* Search Button */}
            <Button className="h-12 bg-primary-600 hover:bg-primary-700 rounded-xl">
              <SearchIcon className="mr-2 h-5 w-5" />
              Search
            </Button>
          </div>

          {/* Additional Filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="rounded-full">
              <Filter className="mr-2 h-4 w-4" />
              GPA Range
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              Deadline
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              Funding Amount
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              More Filters
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Refine Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Type</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">Universities</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">Scholarships</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Fit Score</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">90-100%</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">80-89%</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">70-79%</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Deadline</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">Next 30 days</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="ml-2 text-sm">Next 3 months</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Showing {mockResults.length} results</p>
              <Select defaultValue="relevance">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="fit-score">Fit Score</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {mockResults.map((result) => (
              <Card key={result.id} className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-0">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{result.name}</h3>
                        <Badge 
                          variant={result.type === 'University' ? 'default' : 'secondary'}
                          className="rounded-full"
                        >
                          {result.type}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{result.location}</p>
                      <p className="text-gray-700 mb-4">{result.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-2xl font-bold ${
                        result.fitScore >= 90 ? 'text-success-600' : 
                        result.fitScore >= 80 ? 'text-accent-600' : 'text-gray-600'
                      }`}>
                        {result.fitScore}%
                      </div>
                      <p className="text-xs text-gray-500">Fit Score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Field</p>
                      <p className="font-medium">{result.field}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Deadline</p>
                      <p className="font-medium text-accent-600">{result.deadline}</p>
                    </div>
                    {result.tuition && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Tuition</p>
                        <p className="font-medium">{result.tuition}</p>
                      </div>
                    )}
                    {result.amount && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Amount</p>
                        <p className="font-medium text-success-600">{result.amount}</p>
                      </div>
                    )}
                    {result.acceptance && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Acceptance</p>
                        <p className="font-medium">{result.acceptance}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      className="flex-1 bg-primary-600 hover:bg-primary-700 rounded-xl"
                      onClick={() => handleViewDetails(result)}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      className="rounded-xl"
                      onClick={() => handleSave(result)}
                    >
                      Save
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* University Details Dialog */}
      <UniversityDetailsDialog 
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
        university={selectedUniversity}
      />
    </div>
  );
};

export default Search;
