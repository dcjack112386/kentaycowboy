import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Mail, User, CheckCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingSchema } from "@shared/schema";
import { z } from "zod";

const eventTypes = [
  { value: "festival", label: "Music Festival" },
  { value: "concert", label: "Concert" },
  { value: "corporate", label: "Corporate Event" },
  { value: "wedding", label: "Wedding" },
  { value: "private", label: "Private Party" },
  { value: "other", label: "Other" },
];

const budgetRanges = [
  { value: "under10k", label: "Under $10,000" },
  { value: "10k-25k", label: "$10,000 - $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" },
  { value: "over100k", label: "Over $100,000" },
  { value: "discuss", label: "Prefer to discuss" },
];

const durations = [
  { value: "30min", label: "30 minutes" },
  { value: "45min", label: "45 minutes" },
  { value: "1hour", label: "1 hour" },
  { value: "90min", label: "90 minutes" },
  { value: "2hours", label: "2 hours" },
  { value: "custom", label: "Custom" },
];

const services = [
  { id: "festivals", label: "Festivals & Concert Venues" },
  { id: "corporate", label: "Corporate Events & Private Parties" },
  { id: "weddings", label: "Weddings & Special Occasions" },
  { id: "production", label: "Full Production Available" },
];

export default function Booking() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm({
    resolver: zodResolver(insertBookingSchema.extend({
      agreed: z.boolean().refine(val => val === true, {
        message: "You must agree to the terms and conditions"
      })
    })),
    defaultValues: {
      contactName: "",
      organization: "",
      email: "",
      phone: "",
      eventType: "",
      expectedAttendance: undefined,
      eventDate: "",
      startTime: "",
      duration: "",
      location: "",
      budgetRange: "",
      specialRequests: "",
      agreed: false,
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: any) => {
      const { agreed, ...bookingData } = data;
      return apiRequest('POST', '/api/booking', bookingData);
    },
    onSuccess: () => {
      toast({
        title: "Booking request submitted!",
        description: "Thank you for your interest. We'll contact you within 48 hours at kentaybooking07@gmail.com.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/booking'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    createBookingMutation.mutate(data);
  };

  return (
    <main className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-8 sm:mb-12 text-country-brown-dark">Book Kentay Cowboy</h1>
        
        {/* Booking Hero */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <Card className="overflow-hidden shadow-xl bg-country-brown">
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Concert stage" 
                  className="w-full h-48 sm:h-64 md:h-full object-cover"
                />
              </div>
              <CardContent className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 text-white">
                <h2 className="text-2xl sm:text-3xl font-serif mb-4 sm:mb-6">Professional Entertainment</h2>
                <div className="space-y-4 mb-6">
                  {services.map((service) => (
                    <div key={service.id} className="flex items-center">
                      <CheckCircle className="text-country-orange mr-3 w-5 h-5" />
                      <span>{service.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-country-tan">
                  Available for bookings nationwide. Professional sound and lighting equipment included. Contact us for custom performance packages at kentaybooking07@gmail.com.
                </p>
              </CardContent>
            </div>
          </Card>
        </div>

        {/* Booking Form */}
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-lg bg-country-cream">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <h2 className="text-2xl sm:text-3xl font-serif text-center mb-6 sm:mb-8 text-country-brown-dark">Request a Quote</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                  {/* Contact Information */}
                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Contact Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="organization"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Organization</FormLabel>
                          <FormControl>
                            <Input placeholder="Company or organization" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Phone Number *</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Event Details */}
                  <div className="border-t border-gray-300 pt-6">
                    <h3 className="text-xl font-serif mb-4 text-country-brown-dark">Event Details</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <FormField
                        control={form.control}
                        name="eventType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-country-brown-dark font-semibold">Event Type *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select event type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {eventTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="expectedAttendance"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-country-brown-dark font-semibold">Expected Attendance</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="Number of guests" 
                                {...field}
                                onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <FormField
                        control={form.control}
                        name="eventDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-country-brown-dark font-semibold">Event Date *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="startTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-country-brown-dark font-semibold">Start Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-country-brown-dark font-semibold">Performance Duration</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {durations.map((duration) => (
                                  <SelectItem key={duration.value} value={duration.value}>
                                    {duration.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem className="mb-6">
                          <FormLabel className="text-country-brown-dark font-semibold">Event Location *</FormLabel>
                          <FormControl>
                            <Input placeholder="Venue name, city, state" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Additional Information */}
                  <div className="border-t border-gray-300 pt-6">
                    <h3 className="text-xl font-serif mb-4 text-country-brown-dark">Additional Information</h3>
                    
                    <FormField
                      control={form.control}
                      name="budgetRange"
                      render={({ field }) => (
                        <FormItem className="mb-6">
                          <FormLabel className="text-country-brown-dark font-semibold">Budget Range</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select budget range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {budgetRanges.map((range) => (
                                <SelectItem key={range.value} value={range.value}>
                                  {range.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="specialRequests"
                      render={({ field }) => (
                        <FormItem className="mb-6">
                          <FormLabel className="text-country-brown-dark font-semibold">Special Requests & Details</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={5}
                              placeholder="Tell us about your event, any special requirements, technical needs, or specific songs you'd like to hear..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="agreed"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 mb-6">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm text-gray-700">
                              I agree to the terms and conditions and privacy policy *
                            </FormLabel>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={createBookingMutation.isPending}
                    className="w-full bg-country-orange hover:bg-country-orange-light text-white py-4 font-semibold text-lg"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {createBookingMutation.isPending ? "Submitting..." : "Submit Booking Request"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="mt-8 sm:mt-12 text-center">
            <h3 className="text-xl sm:text-2xl font-serif mb-4 sm:mb-6 text-country-brown-dark">Other Ways to Reach Us</h3>
            <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
              <div>
                <div className="bg-country-orange text-white w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Phone className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h4 className="font-serif text-base sm:text-lg mb-2 text-country-brown-dark">Phone</h4>
                <p className="text-gray-600 text-sm sm:text-base">(614) 740 - 2227</p>
              </div>
              <div>
                <div className="bg-country-brown text-white w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Mail className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h4 className="font-serif text-base sm:text-lg mb-2 text-country-brown-dark">Email</h4>
                <p className="text-gray-600 text-sm sm:text-base break-all">kentaybooking07@gmail.com</p>
              </div>
              <div>
                <div className="bg-country-orange-light text-white w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <User className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h4 className="font-serif text-base sm:text-lg mb-2 text-country-brown-dark">Management</h4>
                <p className="text-gray-600 text-sm sm:text-base">Hang Em Up Ent</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
