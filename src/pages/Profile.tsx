
import { useState, useRef } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Upload, User, Calendar, ArrowUp, X } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Profile = () => {
  const [profileData, setProfileData] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@email.com',
    dateOfBirth: '1999-05-15',
    nationality: 'United States',
    currentCountry: 'United States',
    gpa: '3.8',
    testScores: {
      sat: '1450',
      gre: '325',
      ielts: '7.5',
      toefl: ''
    },
    fieldOfStudy: 'Computer Science',
    degreeLevel: 'Masters',
    preferredCountries: ['United States', 'United Kingdom', 'Canada'],
    bio: 'Passionate computer science student with experience in machine learning and software development. Seeking opportunities to pursue advanced research in AI.'
  });

  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'resume.pdf', type: 'Resume', uploadDate: '2024-03-15', status: 'verified' },
    { name: 'transcript.pdf', type: 'Transcript', uploadDate: '2024-03-10', status: 'pending' },
    { name: 'personal_statement.pdf', type: 'Personal Statement', uploadDate: '2024-03-12', status: 'verified' }
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);

  const profileStrength = 85;
  const completionItems = [
    { item: 'Basic Information', completed: true, weight: 20 },
    { item: 'Academic Records', completed: true, weight: 25 },
    { item: 'Test Scores', completed: true, weight: 20 },
    { item: 'Documents Upload', completed: false, weight: 20 },
    { item: 'Personal Statement', completed: true, weight: 15 }
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestScoreChange = (test: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      testScores: {
        ...prev.testScores,
        [test]: value
      }
    }));
  };

  const handleFileUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files).map(file => {
        const date = new Date();
        return {
          name: file.name,
          type: getFileType(file),
          uploadDate: date.toISOString().split('T')[0],
          status: 'pending'
        };
      });
      
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast({
        title: "Files uploaded",
        description: `${files.length} file(s) have been uploaded successfully.`,
      });
    }
  };

  const getFileType = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (extension === 'pdf') return 'Document';
    if (['doc', 'docx'].includes(extension || '')) return 'Document';
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension || '')) return 'Image';
    return 'Other';
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    toast({
      title: "File removed",
      description: "The file has been removed successfully.",
    });
  };

  const handleSaveChanges = () => {
    setIsSaving(true);
    
    // Simulate save process
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Profile updated",
        description: "Your profile changes have been saved successfully.",
      });
    }, 1000);
  };

  const handleViewUniversityDetails = (universityId: string) => {
    toast({
      title: "University Details",
      description: `Viewing details for university ID: ${universityId}`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            My Profile
          </h1>
          <p className="text-gray-600">
            Complete your profile to get better scholarship and university matches
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Strength */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold">Profile Strength</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-primary-600">{profileStrength}%</div>
                  <Progress value={profileStrength} className="h-3 mt-2" />
                </div>
                <div className="space-y-2">
                  {completionItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className={item.completed ? 'text-gray-900' : 'text-gray-500'}>
                        {item.item}
                      </span>
                      <div className={`w-2 h-2 rounded-full ${item.completed ? 'bg-success-500' : 'bg-gray-300'}`}></div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-primary-600 hover:bg-primary-700 rounded-xl">
                  <ArrowUp className="mr-2 h-4 w-4" />
                  Improve Profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Matches Found</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Applications</span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Profile Views</span>
                  <span className="font-semibold">156</span>
                </div>
              </CardContent>
            </Card>

            {/* University Quick Access */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold">My Universities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {['MIT', 'Stanford', 'Harvard'].map((university, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-gray-900">{university}</span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleViewUniversityDetails(`univ-${index}`)}
                    >
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Personal Information */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl font-semibold">Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName" className="text-sm font-medium">First Name</Label>
                    <Input
                      id="firstName"
                      value={profileData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="mt-2 h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-sm font-medium">Last Name</Label>
                    <Input
                      id="lastName"
                      value={profileData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="mt-2 h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-2 h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateOfBirth" className="text-sm font-medium">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={profileData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      className="mt-2 h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="nationality" className="text-sm font-medium">Nationality</Label>
                    <Select value={profileData.nationality} onValueChange={(value) => handleInputChange('nationality', value)}>
                      <SelectTrigger className="mt-2 h-12 rounded-xl border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="United States">United States</SelectItem>
                        <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                        <SelectItem value="Canada">Canada</SelectItem>
                        <SelectItem value="Australia">Australia</SelectItem>
                        <SelectItem value="Germany">Germany</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="currentCountry" className="text-sm font-medium">Current Country</Label>
                    <Select value={profileData.currentCountry} onValueChange={(value) => handleInputChange('currentCountry', value)}>
                      <SelectTrigger className="mt-2 h-12 rounded-xl border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="United States">United States</SelectItem>
                        <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                        <SelectItem value="Canada">Canada</SelectItem>
                        <SelectItem value="Australia">Australia</SelectItem>
                        <SelectItem value="Germany">Germany</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl font-semibold">Academic Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="fieldOfStudy" className="text-sm font-medium">Field of Study</Label>
                    <Select value={profileData.fieldOfStudy} onValueChange={(value) => handleInputChange('fieldOfStudy', value)}>
                      <SelectTrigger className="mt-2 h-12 rounded-xl border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Business">Business</SelectItem>
                        <SelectItem value="Medicine">Medicine</SelectItem>
                        <SelectItem value="Arts">Arts & Humanities</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="degreeLevel" className="text-sm font-medium">Degree Level</Label>
                    <Select value={profileData.degreeLevel} onValueChange={(value) => handleInputChange('degreeLevel', value)}>
                      <SelectTrigger className="mt-2 h-12 rounded-xl border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bachelors">Bachelor's</SelectItem>
                        <SelectItem value="Masters">Master's</SelectItem>
                        <SelectItem value="PhD">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="gpa" className="text-sm font-medium">GPA</Label>
                    <Input
                      id="gpa"
                      value={profileData.gpa}
                      onChange={(e) => handleInputChange('gpa', e.target.value)}
                      placeholder="4.0 scale"
                      className="mt-2 h-12 rounded-xl border-gray-200"
                    />
                  </div>
                </div>

                {/* Test Scores */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">Test Scores</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="sat" className="text-sm font-medium">SAT</Label>
                      <Input
                        id="sat"
                        value={profileData.testScores.sat}
                        onChange={(e) => handleTestScoreChange('sat', e.target.value)}
                        placeholder="1600 scale"
                        className="mt-2 h-12 rounded-xl border-gray-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="gre" className="text-sm font-medium">GRE</Label>
                      <Input
                        id="gre"
                        value={profileData.testScores.gre}
                        onChange={(e) => handleTestScoreChange('gre', e.target.value)}
                        placeholder="340 scale"
                        className="mt-2 h-12 rounded-xl border-gray-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ielts" className="text-sm font-medium">IELTS</Label>
                      <Input
                        id="ielts"
                        value={profileData.testScores.ielts}
                        onChange={(e) => handleTestScoreChange('ielts', e.target.value)}
                        placeholder="9.0 scale"
                        className="mt-2 h-12 rounded-xl border-gray-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="toefl" className="text-sm font-medium">TOEFL</Label>
                      <Input
                        id="toefl"
                        value={profileData.testScores.toefl}
                        onChange={(e) => handleTestScoreChange('toefl', e.target.value)}
                        placeholder="120 scale"
                        className="mt-2 h-12 rounded-xl border-gray-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="mt-6">
                  <Label htmlFor="bio" className="text-sm font-medium">Personal Statement / Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Tell us about yourself, your goals, and aspirations..."
                    className="mt-2 min-h-32 rounded-xl border-gray-200"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl font-semibold">Documents</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                
                {/* Upload Area */}
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-6 hover:border-primary-400 transition-colors cursor-pointer"
                  onClick={handleFileUpload}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Documents</h3>
                  <p className="text-gray-600 mb-4">
                    Drag and drop files here or click to browse
                  </p>
                  <Button 
                    variant="outline" 
                    className="rounded-xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFileUpload();
                    }}
                  >
                    Choose Files
                  </Button>
                  <p className="text-xs text-gray-500 mt-2">
                    Supported formats: PDF, DOC, DOCX (Max 10MB)
                  </p>
                </div>

                {/* Uploaded Files */}
                <div className="space-y-3">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                          <Upload className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{file.name}</h4>
                          <p className="text-sm text-gray-600">{file.type} • Uploaded {file.uploadDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={file.status === 'verified' ? 'default' : 'secondary'}
                          className="capitalize"
                        >
                          {file.status}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleRemoveFile(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button 
                className="bg-primary-600 hover:bg-primary-700 px-8 py-3 rounded-xl text-lg font-semibold"
                onClick={handleSaveChanges}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
