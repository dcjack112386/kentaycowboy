import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Heart, Reply, Send, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertFanMessageSchema, type FanMessage } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

export default function Blog() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm({
    resolver: zodResolver(insertFanMessageSchema),
    defaultValues: {
      name: "",
      city: "",
      message: "",
    },
  });

  const { data: messages = [], isLoading } = useQuery<FanMessage[]>({
    queryKey: ['/api/fan-messages'],
  });

  const createMessageMutation = useMutation({
    mutationFn: async (data: typeof insertFanMessageSchema._type) => {
      return apiRequest('POST', '/api/fan-messages', data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. Kentay loves hearing from fans!",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/fan-messages'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const likeMutation = useMutation({
    mutationFn: async (messageId: number) => {
      return apiRequest('POST', `/api/fan-messages/${messageId}/like`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/fan-messages'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not like message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: typeof insertFanMessageSchema._type) => {
    createMessageMutation.mutate(data);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = ['bg-country-orange', 'bg-country-brown', 'bg-country-orange-light'];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <main className="py-16 bg-gradient-to-b from-country-cream to-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">Fan Messages</h1>
        
        {/* Write Message Form */}
        <div className="max-w-2xl mx-auto mb-16">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-serif mb-6 text-country-brown-dark text-center">Write a Message to Kentay</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-country-brown-dark font-semibold">Your City</FormLabel>
                          <FormControl>
                            <Input placeholder="Where are you from?" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-country-brown-dark font-semibold">Your Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            rows={6} 
                            placeholder="Share your thoughts, memories, or just say hello!" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    disabled={createMessageMutation.isPending}
                    className="w-full bg-country-orange hover:bg-country-orange-light text-white font-semibold"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {createMessageMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Fan Messages */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-8 text-country-brown-dark">Messages from Fans</h2>
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading messages...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No messages yet. Be the first to write to Kentay!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((message) => (
                <Card key={message.id} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`${getAvatarColor(message.name)} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg`}>
                        {getInitials(message.name)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-country-brown-dark">{message.name}</h3>
                          {message.city && (
                            <>
                              <span className="text-gray-500">•</span>
                              <span className="text-gray-500 text-sm">{message.city}</span>
                            </>
                          )}
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-500 text-sm">
                            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">{message.message}</p>
                        <div className="flex items-center space-x-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => likeMutation.mutate(message.id)}
                            disabled={likeMutation.isPending}
                            className="text-country-orange hover:text-country-brown font-semibold p-0 h-auto"
                          >
                            <Heart className="w-4 h-4 mr-1" />
                            Like ({message.likes})
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-country-orange hover:text-country-brown font-semibold p-0 h-auto"
                          >
                            <Reply className="w-4 h-4 mr-1" />
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
