import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const vendorRegistrationSchema = z.object({
  // Personal Information
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  
  // Business Information
  businessName: z.string().min(3, "Business name must be at least 3 characters"),
  businessType: z.string().min(1, "Please select business type"),
  businessDescription: z.string().min(50, "Business description must be at least 50 characters"),
  businessRegistrationNumber: z.string().min(1, "Registration number required"),
  taxIdNumber: z.string().min(1, "Tax ID required"),
  
  // Address Information
  addressLine1: z.string().min(5, "Address required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City required"),
  state: z.string().min(2, "State required"),
  postalCode: z.string().min(5, "Valid postal code required"),
  country: z.string().min(2, "Country required"),
  
  // Bank Information
  bankName: z.string().min(1, "Bank name required"),
  accountHolderName: z.string().min(1, "Account holder name required"),
  accountNumber: z.string().min(8, "Valid account number required"),
  routingNumber: z.string().min(9, "Valid routing number required"),
  
  // Documents
  businessLicense: z.string().optional(),
  taxCertificate: z.string().optional(),
  identificationDocument: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type VendorRegistrationForm = z.infer<typeof vendorRegistrationSchema>;

export default function VendorRegistration() {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();

  const form = useForm<VendorRegistrationForm>({
    resolver: zodResolver(vendorRegistrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      businessName: "",
      businessType: "",
      businessDescription: "",
      businessRegistrationNumber: "",
      taxIdNumber: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      routingNumber: "",
    },
  });

  const registerVendorMutation = useMutation({
    mutationFn: (data: VendorRegistrationForm) =>
      apiRequest("/api/vendors/register", { method: "POST", body: data }),
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Your vendor application has been submitted for review.",
      });
      // Redirect to pending approval page
      window.location.href = "/vendor/pending-approval";
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: VendorRegistrationForm) => {
    registerVendorMutation.mutate(data);
  };

  const steps = [
    {
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: "fas fa-user"
    },
    {
      title: "Business Details", 
      description: "Your business information",
      icon: "fas fa-building"
    },
    {
      title: "Address & Contact",
      description: "Where you're located",
      icon: "fas fa-map-marker-alt"
    },
    {
      title: "Banking Information",
      description: "Payment details",
      icon: "fas fa-credit-card"
    },
    {
      title: "Documentation",
      description: "Required documents",
      icon: "fas fa-file-alt"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Become a Vendor
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Join thousands of successful merchants on MAZENEL MARKETPLACE
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                  index <= currentStep 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                }`}>
                  <i className={`${step.icon} text-sm`}></i>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-full mx-2 ${
                    index < currentStep ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {steps[currentStep].title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {steps[currentStep].description}
            </p>
          </div>
        </div>

        {/* Registration Form */}
        <Card className="glass border-0 shadow-xl">
          <CardContent className="p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Step 0: Personal Information */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        {...form.register("firstName")}
                        className="mt-1"
                        placeholder="Enter your first name"
                      />
                      {form.formState.errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        {...form.register("lastName")}
                        className="mt-1"
                        placeholder="Enter your last name"
                      />
                      {form.formState.errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      className="mt-1"
                      placeholder="Enter your email address"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      {...form.register("phone")}
                      className="mt-1"
                      placeholder="Enter your phone number"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="password">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        {...form.register("password")}
                        className="mt-1"
                        placeholder="Create a strong password"
                      />
                      {form.formState.errors.password && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.password.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        {...form.register("confirmPassword")}
                        className="mt-1"
                        placeholder="Confirm your password"
                      />
                      {form.formState.errors.confirmPassword && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Business Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input
                      id="businessName"
                      {...form.register("businessName")}
                      className="mt-1"
                      placeholder="Enter your business name"
                    />
                    {form.formState.errors.businessName && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.businessName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="businessType">Business Type *</Label>
                    <select
                      id="businessType"
                      {...form.register("businessType")}
                      className="w-full mt-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select business type</option>
                      <option value="sole_proprietorship">Sole Proprietorship</option>
                      <option value="llc">LLC</option>
                      <option value="corporation">Corporation</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                    {form.formState.errors.businessType && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.businessType.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="businessDescription">Business Description *</Label>
                    <Textarea
                      id="businessDescription"
                      {...form.register("businessDescription")}
                      className="mt-1"
                      rows={4}
                      placeholder="Describe your business, products, and target market"
                    />
                    {form.formState.errors.businessDescription && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.businessDescription.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="businessRegistrationNumber">Business Registration Number *</Label>
                      <Input
                        id="businessRegistrationNumber"
                        {...form.register("businessRegistrationNumber")}
                        className="mt-1"
                        placeholder="Enter registration number"
                      />
                      {form.formState.errors.businessRegistrationNumber && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.businessRegistrationNumber.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="taxIdNumber">Tax ID Number *</Label>
                      <Input
                        id="taxIdNumber"
                        {...form.register("taxIdNumber")}
                        className="mt-1"
                        placeholder="Enter tax ID number"
                      />
                      {form.formState.errors.taxIdNumber && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.taxIdNumber.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                >
                  <i className="fas fa-arrow-left mr-2"></i>
                  Previous
                </Button>
                
                {currentStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  >
                    Next
                    <i className="fas fa-arrow-right ml-2"></i>
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={registerVendorMutation.isPending}
                    className="bg-gradient-to-r from-primary-600 to-purple-600"
                  >
                    {registerVendorMutation.isPending ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check mr-2"></i>
                        Submit Application
                      </>
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass border-0 text-center p-6">
            <div className="text-primary-600 mb-4">
              <i className="fas fa-chart-line text-3xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Grow Your Business</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Reach millions of customers and scale your business globally
            </p>
          </Card>
          
          <Card className="glass border-0 text-center p-6">
            <div className="text-green-600 mb-4">
              <i className="fas fa-shield-alt text-3xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Secure Payments</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Get paid securely with our integrated payment processing
            </p>
          </Card>
          
          <Card className="glass border-0 text-center p-6">
            <div className="text-purple-600 mb-4">
              <i className="fas fa-headset text-3xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">24/7 Support</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Our dedicated team is here to help you succeed
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}