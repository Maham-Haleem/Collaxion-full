import React, { createContext, useState, useEffect, ReactNode } from "react";

interface DashboardContextType {
  internships: any[];
  projects: any[];
  mous: any[];
  userProfile: any;
  addInternship: (data: any) => void;
  addProject: (data: any) => void;
  addMoU: (data: any) => Promise<any>;
  updateMouStatus: (id: string, status: string, category: string) => Promise<boolean>;
  deleteMou: (id: string) => Promise<boolean>;
  fetchMous: () => Promise<any[]>;
  addSignatureToMou: (mouId: string, type: string, signatureData: any) => Promise<any>;
  updateProfile: (newData: any) => void;
}

export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

interface DashboardProviderProps {
  children: ReactNode;
}

export const DashboardProvider: React.FC<DashboardProviderProps> = ({ children }) => {
  const [internships, setInternships] = useState([
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Tech Solutions",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      skills: "React, TypeScript",
      date: "2024-01-20",
      applications: 45,
      status: "Active"
    },
  ]);
  
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "AI Healthcare Diagnostics",
      type: "Research",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
      date: "2024-01-22",
      applications: 23,
      status: "Active"
    },
  ]);
  
  const [mous, setMous] = useState<any[]>([]);
  
  const [userProfile, setUserProfile] = useState({
    name: "Tech Solutions",
    companyName: "Tech Solutions",
    email: "hr@techsolutions.com",
    logo: "https://ui-avatars.com/api/?name=Tech+Solutions&background=193648&color=fff&size=256",
    industry: "Information Technology",
    phone: "+92 300 1234567",
    website: "https://techsolutions.com",
    address: "Islamabad, Pakistan",
    about: "We are a leading software house specializing in AI and Web Development."
  });

  const API_BASE_URL = "http://192.168.18.18:5000/api";

  const fetchMous = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/mou/all`);
      if (res.ok) {
        const data = await res.json();
        const processedMous = data.map((mou: any) => {
          let status = mou.status || 'Draft';
          let category = mou.category || 'draft';
          
          if (mou.endDate) {
            const today = new Date();
            const endDate = new Date(mou.endDate);
            const daysUntilExpiry = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
            
            if (daysUntilExpiry <= 0) {
              category = 'expired';
              status = 'Expired';
            } else if (daysUntilExpiry <= 30 && category === 'active') {
              category = 'expiring';
              status = 'Active';
            }
          }
          
          status = status.charAt(0).toUpperCase() + status.slice(1);
          
          return {
            ...mou,
            _id: mou._id || mou.id,
            id: mou._id || mou.id,
            category,
            status,
            mouNumber: mou.mouNumber || `MOU-${new Date().getFullYear()}-${mou._id ? mou._id.slice(-4) : '0001'}`,
            department: mou.department || mou.dept,
            industryLogo: mou.industryLogo || userProfile.logo,
            universityLogo: mou.universityLogo || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANAAAACUCAMAAADVs1c8AAAAzFBMVEX///8VT34oXIcASHr7+/v19fUAQ3e7vL7l6e4ARXjo7PDh5usAPnT19/nBwsTU2+Po6OkAAFwAJ2mmtcbv8fQAIWbT1NW0tbegsMIAO3PkoTlqgqDKy8wAMm789e3459Pd3d7ps2jjnSq0wM6WqLxYeZpAY4vhlQC+yNRdao+HjqgnQ3eGnLPI0tzxz6UALWtDa5B6kqyip7mSmrHmqVDru3ruxZD/9eX74sPz1rI1WITnrVvlpUUADmBUcJQuTn0AF2MuPHNseZpKW4bgIb8rAAAUw0lEQVR4nO1dDXuiRtcedFAE+WiYIAY/UEBZA4lsoklNatrk//+n95wzQDSb3W77Pg32uva0zZIR7Nycr/ucGVjG/m1JzxSfTbfbKfOVs/Rf/9/965JeKwv2sJzNlg9soVz/1xGZUV9pF3fzK8au5ndBW+lHvOk5/X9ExB1F6fn3T1PGpk/3fltROrFoelb/XLSsDRDa0dXthLHJ7ZWLv7Uzrel5/VOxg54C0na3jwRoi4BAY4Hd9Mz+kfBo3VEIULZFDd3dbjMCpHTW/0VHMosd6UdRxv7VBfnQlT+WI71dZjY9v78r9rot1aGc++rD/IEx+KH653Ks3V7/x8wu7pRw2ueQee6WW8a2yzvGoj+UcrzjNz3HvyOLYTnvXh81MXmaTSazJ3AkZvdLQ1SG66Zn+dOSD3uVGhLylcl2/vAw3yIgZiaV8nrDvNl5/qSYcaWe9i6GaMbhv/vlZrO8h2P4nMfPlTkO4/9AbNCCfuX4CWhgcn+1fbibPs7ns+n0YXs1BUx5UgWMfnDqSZbbSac0qFasobEtHzezx+nDfP5wdTvbzIGiAuibVomok9gnnZJ4uijx9JMUZ3o130zYZDq9ms+v7kE791UI6mjsF8ljx3d/f0sfefr98fHl4+fnr28vX3ZPz+1Ff9vTb/cvLy8vz58eG3vaf9N/+3zq/QP8UPiU4pYgQAAAABJRU5ErkJggg=="
          };
        });
        
        setMous(processedMous);
        return processedMous;
      } else {
        console.error("Failed to fetch MoUs");
        return [];
      }
    } catch (error) {
      console.error("Error fetching MoUs:", error);
      return [];
    }
  };

  const updateMouStatusInBackend = async (mouId: string, status: string, category: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/mou/status/${mouId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, category, updatedAt: new Date().toISOString() }),
      });
      
      return response.ok;
    } catch (error) {
      console.error("Error updating MoU status:", error);
      return false;
    }
  };

  const deleteMouFromBackend = async (mouId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/mou/${mouId}`, {
        method: 'DELETE',
      });
      return response.ok;
    } catch (error) {
      console.error("Error deleting MoU:", error);
      return false;
    }
  };

  const addInternship = (data: any) => {
    const newInternship = { 
      id: Date.now(), 
      ...data, 
      date: new Date().toISOString().split('T')[0], 
      applications: 0, 
      status: "Active" 
    };
    setInternships([newInternship, ...internships]);
  };

  const addProject = (data: any) => {
    const newProject = { 
      id: Date.now(), 
      ...data, 
      date: new Date().toISOString().split('T')[0], 
      applications: 0, 
      status: "Active" 
    };
    setProjects([newProject, ...projects]);
  };

  const addMoU = async (data: any) => {
    const today = new Date();
    const endDate = new Date();
    
    switch(data.duration) {
      case '6 Months': endDate.setMonth(endDate.getMonth() + 6); break;
      case '1 Year': endDate.setFullYear(endDate.getFullYear() + 1); break;
      case '2 Years': endDate.setFullYear(endDate.getFullYear() + 2); break;
      case '3 Years': endDate.setFullYear(endDate.getFullYear() + 3); break;
      case '5 Years': endDate.setFullYear(endDate.getFullYear() + 5); break;
      default: endDate.setFullYear(endDate.getFullYear() + 1);
    }

    const nextReview = new Date();
    nextReview.setMonth(nextReview.getMonth() + 3);

    const mouData = {
      title: data.title,
      university: data.university,
      department: data.dept,
      type: data.type,
      duration: data.duration,
      description: data.description,
      objectives: data.objectives.split('\n').filter((obj: string) => obj.trim()),
      terms: data.terms.split('\n').filter((term: string) => term.trim()),
      contactPerson: data.contactPerson,
      contactEmail: data.contactEmail,
      contactPhone: data.contactPhone,
      status: "Draft",
      category: "draft",
      industryPartner: userProfile.name,
      industryLogo: userProfile.logo,
      companyName: userProfile.companyName,
      address: userProfile.address,
      startDate: today.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      universityLogo: data.university === "Riphah International University" 
        ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAA3lBMVEX///8YRHTDw8PH0dz7+/vGxsbMzMzAwMDIyMjQ0NAAM2oAKWTU1NQAJ2MUQnMlTXvy8vIANWvf39/29vYAOm4AMWrl5eXW3ubx9Pfu7u7Z2dnjmgC5xdMAO27j4+NbdpdpgJ6FmbE/Y4vj6O7d4+qWqL16jKezv86hscQAH2LkoCHloSW0wM+ls8TjlwD88+Ty0qD9+fE8Xob23rnwyo/02a356tFTbpGDlq8tUX3twHbqtFrsu2v02aznpzb78N7orEcAAFfvx4bj07Xxzpbnqj/45cYAGFwADlkAGl6stjuXAAATNElEQVR4nO1dDXuayBYeYERRRPkQUDCAiBoTkkjbIE02yc1tu3f//x+658wAMdl2u7v9kPThfZ42CJhnXs73mRlCSIsWLVq0aNGiRYsWLVq0aNGiRYsWLVq0aNNMfwfTvsHbbRqGZR1LcpZjhP9jVrGdW/Z0OWzz99xfln/A+6mS0cA5S5zn+XkefLvbF/3Jfaf2dz+dfH0R5P6Dcfwvu3M2v0PWz1+G0r78Ldj9b3f1s7N7ffd6T4zrh33bP7qnL9bzq79/2+3fdv/4/Zl//fU/zi/cfeSneX1+c/9h//R8/2p/si/fXt9/+vLt9c3bR//v9st//xfsD3/b7d/v7//39e1v98svv/63u/2vdv8Lu8PX2/7z+/1/v2z/efvz/wL6j/8H1pivt0V3T8wAAAAASUVORK5CYII="
        : data.university === "NUST University"
        ? "https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/National_University_of_Sciences_and_Technology_logo.png/220px-National_University_of_Sciences_and_Technology_logo.png"
        : data.university === "LUMS University"
        ? "https://upload.wikimedia.org/wikipedia/en/thumb/1/19/LUMS_logo.png/220px-LUMS_logo.png"
        : "https://ui-avatars.com/api/?name=University&background=193648&color=fff&size=256",
      nextReview: nextReview.toISOString().split('T')[0]
    };

    try {
      const response = await fetch(`${API_BASE_URL}/mou/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mouData),
      });

      if (response.ok) {
        const result = await response.json();
        await fetchMous();
        return { success: true, data: result };
      } else {
        const error = await response.json();
        return { success: false, error: error.message || 'Failed to create MoU' };
      }
    } catch (error) {
      console.error("Error creating MoU:", error);
      return { success: false, error: 'Network error' };
    }
  };

  const updateMouStatus = async (id: string, status: string, category: string) => {
    const success = await updateMouStatusInBackend(id, status, category);
    if (success) await fetchMous();
    return success;
  };

  const deleteMou = async (id: string) => {
    const success = await deleteMouFromBackend(id);
    if (success) await fetchMous();
    return success;
  };

  const addSignatureToMou = async (mouId: string, type: string, signatureData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/mou/${mouId}/add-signature`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signatureData),
      });
      
      if (response.ok) {
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.message || 'Failed to add signature' };
      }
    } catch (error) {
      console.error("Error adding signature:", error);
      return { success: false, error: 'Network error' };
    }
  };

  const updateProfile = (newData: any) => setUserProfile(newData);

  useEffect(() => {
    fetchMous();
  }, []);

  const contextValue: DashboardContextType = {
    internships,
    projects,
    mous,
    userProfile,
    addInternship,
    addProject,
    addMoU,
    updateMouStatus,
    deleteMou,
    fetchMous,
    addSignatureToMou,
    updateProfile
  };

  return (
    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  );
};