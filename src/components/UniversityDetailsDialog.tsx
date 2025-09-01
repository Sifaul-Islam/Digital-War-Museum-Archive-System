import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Calendar, DollarSign, Users, GraduationCap, Star } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';
import ApplicationForm from './ApplicationForm';

interface UniversityDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  university: any;
}

const UniversityDetailsDialog = ({ isOpen, onClose, university }: UniversityDetailsDialogProps) => {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  
  if (!university) return null;

  const handleStartApplication = () => {
    console.log('Start Application clicked for:', university.name);
    setShowApplicationForm(true);
  };

  const handleSaveToFavorites = () => {
    console.log('Save to Favorites clicked for:', university.name);
    toast({
      title: "Saved to Favorites",
      description: `${university.name} has been saved to your favorites`,
    });
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              {university.name}
              <Badge variant={university.type === 'University' ? 'default' : 'secondary'}>
                {university.type}
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Main Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location & Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Location</h4>
                  <p className="text-lg">{university.location}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Description</h4>
                  <p className="text-gray-700">{university.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Field of Study</h4>
                  <p className="text-lg">{university.field}</p>
                </div>
              </CardContent>
            </Card>

            {/* Fit Score Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Fit Score & Rating
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`text-6xl font-bold ${
                    university.fitScore >= 90 ? 'text-success-600' : 
                    university.fitScore >= 80 ? 'text-accent-600' : 'text-gray-600'
                  }`}>
                    {university.fitScore}%
                  </div>
                  <p className="text-gray-500 mt-2">Match Score</p>
                </div>
              </CardContent>
            </Card>

            {/* Academic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {university.acceptance && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Acceptance Rate</h4>
                    <p className="text-lg font-semibold text-red-600">{university.acceptance}</p>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Programs Available</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline">{university.field}</Badge>
                    <Badge variant="outline">Engineering</Badge>
                    <Badge variant="outline">Science</Badge>
                    <Badge variant="outline">Business</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Financial Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {university.tuition && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Tuition</h4>
                    <p className="text-lg font-semibold text-blue-600">{university.tuition}</p>
                  </div>
                )}
                {university.amount && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Scholarship Amount</h4>
                    <p className="text-lg font-semibold text-green-600">{university.amount}</p>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Financial Aid</h4>
                  <p className="text-gray-700">Available for qualified students</p>
                </div>
              </CardContent>
            </Card>

            {/* Application Info */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Application Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Application Deadline</h4>
                    <p className="text-lg font-semibold text-red-600">{university.deadline}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Application Fee</h4>
                    <p className="text-lg">$75</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Requirements</h4>
                    <p className="text-lg">GPA 3.5+, TOEFL, Essays</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-3">Required Documents</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Transcripts</Badge>
                    <Badge variant="outline">Letters of Recommendation</Badge>
                    <Badge variant="outline">Personal Statement</Badge>
                    <Badge variant="outline">Test Scores</Badge>
                    <Badge variant="outline">Portfolio (if applicable)</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3 mt-6">
            <Button 
              className="flex-1 bg-primary-600 hover:bg-primary-700"
              onClick={handleStartApplication}
            >
              Start Application
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleSaveToFavorites}
            >
              Save to Favorites
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ApplicationForm 
        isOpen={showApplicationForm}
        onClose={() => setShowApplicationForm(false)}
        universityName={university.name}
      />
    </>
  );
};

export default UniversityDetailsDialog;
