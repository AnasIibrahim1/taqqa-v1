"use client"
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/components/Toast/ToastContainer";
import { useRouter } from "next/navigation";

// Mock user data to simulate database data
const defaultUserData = {
  firstName: "John",
  lastName: "Doe", 
  email: "john.doe@example.com",
  address: "123 Main St, City, Country",
  currentPassword: "123456"
};

const sidebarGroups = [
  {
    title: "Manage My Account",
    items: [
      { key: "profile", label: "My Profile" },
      { key: "address", label: "Address Book" },
      { key: "payment", label: "My Payment Options" },
    ],
  },
  {
    title: "My Orders",
    items: [
      { key: "returns", label: "My Returns" },
      { key: "cancellations", label: "My Cancellations" },
    ],
  },
  {
    title: "My Wishlist",
    items: [
    ],
  },
];

export default function AccountPage() {
  const { user, isLoggedIn, updateUser } = useUser();
  const { showToast } = useToast();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/sign");
    }
  }, [isLoggedIn, router]);

  const [selectedSection, setSelectedSection] = useState<
    'profile' | 'address' | 'payment' | 'returns' | 'cancellations' | 'wishlist'
  >('profile');

  // Profile form state
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || defaultUserData.firstName,
    lastName: user?.lastName || defaultUserData.lastName,
    email: user?.email || defaultUserData.email,
    address: user?.address?.street || defaultUserData.address,
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  // Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!profileData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!profileData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!profileData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(profileData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!profileData.address.trim()) {
      newErrors.address = "Address is required";
    }

    // Password validation (only if user is trying to change password)
    if (profileData.newPassword || profileData.confirmPassword || profileData.currentPassword) {
      if (!profileData.currentPassword) {
        newErrors.currentPassword = "Current password is required to change password";
      } else if (profileData.currentPassword !== defaultUserData.currentPassword) {
        newErrors.currentPassword = "Current password is incorrect";
      }
      if (!profileData.newPassword) {
        newErrors.newPassword = "New password is required";
      } else if (profileData.newPassword.length < 6) {
        newErrors.newPassword = "Password must be at least 6 characters";
      }
      if (!profileData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your new password";
      } else if (profileData.newPassword !== profileData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Update user data
      updateUser({
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: profileData.email,
        address: {
          street: profileData.address,
          city: "",
          country: ""
        }
      });
      
      showToast("Profile updated successfully!", "success");
      setSubmitMessage("Profile updated successfully!");
      
      // Clear password fields after successful update
      setProfileData(prev => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      }));

    } catch (error) {
      showToast("Error updating profile. Please try again.", "error");
      setSubmitMessage("Error updating profile. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    setProfileData({
      firstName: user?.firstName || defaultUserData.firstName,
      lastName: user?.lastName || defaultUserData.lastName,
      email: user?.email || defaultUserData.email,
      address: user?.address?.street || defaultUserData.address,
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setErrors({});
    setSubmitMessage("");
  };

  const sectionContent = {
    profile: (
      <>
        <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
        {submitMessage && (
          <div className={`mb-4 p-3 rounded ${submitMessage.includes("Error") ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
            {submitMessage}
          </div>
        )}
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                First Name
              </label>
              <input 
                className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.firstName ? 'border-red-500' : 'border-gray-200'}`}
                type="text" 
                value={profileData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
              />
              {errors.firstName && <p className="text-red-500 text-xs italic mt-1">{errors.firstName}</p>}
            </div>
            <div className="w-full md:w-1/2 px-3">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Last Name
              </label>
              <input 
                className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.lastName ? 'border-red-500' : 'border-gray-200'}`}
                type="text"
                value={profileData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
              />
              {errors.lastName && <p className="text-red-500 text-xs italic mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full px-3">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Email Address
              </label>
              <input 
                className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                type="email"
                value={profileData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full px-3">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Address
              </label>
              <textarea 
                className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.address ? 'border-red-500' : 'border-gray-200'}`}
                rows={3}
                value={profileData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
              />
              {errors.address && <p className="text-red-500 text-xs italic mt-1">{errors.address}</p>}
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full px-3">
              <h3 className="text-xl font-bold mb-4">Change Password</h3>
              <div className="mb-4">
                <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                  Current Password
                </label>
                <input 
                  className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.currentPassword ? 'border-red-500' : 'border-gray-200'}`}
                  type="password"
                  value={profileData.currentPassword}
                  onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                  placeholder="Enter current password"
                />
                {errors.currentPassword && <p className="text-red-500 text-xs italic mt-1">{errors.currentPassword}</p>}
              </div>
              <div className="mb-4">
                <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                  New Password
                </label>
                <input 
                  className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.newPassword ? 'border-red-500' : 'border-gray-200'}`}
                  type="password"
                  value={profileData.newPassword}
                  onChange={(e) => handleInputChange('newPassword', e.target.value)}
                  placeholder="Enter new password"
                />
                {errors.newPassword && <p className="text-red-500 text-xs italic mt-1">{errors.newPassword}</p>}
              </div>
              <div className="mb-4">
                <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                  Confirm New Password
                </label>
                <input 
                  className={`appearance-none block w-full bg-gray-50 text-gray-700 border rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}
                  type="password"
                  value={profileData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm new password"
                />
                {errors.confirmPassword && <p className="text-red-500 text-xs italic mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full px-3 flex justify-end gap-4">
              <button 
                type="button" 
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="bg-[#DB4444] hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      </>
    ),
    address: (
      <>
        <h2 className="text-2xl font-bold mb-4">Address Book</h2>
        <p>Test address content.</p>
      </>
    ),
    payment: (
      <>
        <h2 className="text-2xl font-bold mb-4">Payment Options</h2>
        <p>Test payment content.</p>
      </>
    ),
    returns: (
      <>
        <h2 className="text-2xl font-bold mb-4">Returns</h2>
        <p>Test returns content.</p>
      </>
    ),
    cancellations: (
      <>
        <h2 className="text-2xl font-bold mb-4">Cancellations</h2>
        <p>Test cancellations content.</p>
      </>
    ),
    wishlist: (
      <>
        <h2 className="text-2xl font-bold mb-4">Wishlist</h2>
        <p>Test wishlist content.</p>
      </>
    ),
  };

  return (
    <div className="flex flex-col w-full bg-white justify-start items-start">
      <div className="flex flex-row w-full justify-between items-center">     
        <Breadcrumb customNames={{'/account' : 'My Account'}}/>
        <h1>Welcome, {user?.firstName || 'User'}!</h1>
      </div>
      <div className="flex flex-row w-full justify-between">
        {/* Sidebar */}
        <aside className="w-1/4 p-8 min-w-[200px] h-full flex items-start justify-center">
          <nav>
            <ul className="space-y-8">
              {sidebarGroups.map((group) => (
                <li key={group.title}>
                  <div className="mb-2 font-semibold text-black text-lg">{group.title}</div>
                  <ul className="space-y-4 mb-2">
                    {group.items.map((item) => (
                      <li
                        key={item.key}
                        className={`cursor-pointer transition font-medium text-base ${selectedSection === item.key ? "text-[#DB4444] font-bold" : "text-gray-700 hover:text-[#DB4444]"}`}
                        onClick={() => setSelectedSection(item.key as typeof selectedSection)}
                      >
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        {/* Main Content */}
        <main className="flex flex-col flex-1 p-12 justify-center mb-10 overflow-hidden" style={{boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.1)"}}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {sectionContent[selectedSection]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
