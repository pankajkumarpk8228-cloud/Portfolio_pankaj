import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { contactFormSchema, type ContactFormData } from '@shared/schema';
import { aboutData, socialLinks } from '@/lib/data';

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response;
    },
    onSuccess: () => {
      setIsSubmitted(true);
      reset();
      toast({
        title: 'Message sent!',
        description: 'Thank you for reaching out. I\'ll get back to you soon.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            Get In Touch
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            Contact Me
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? 
            I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div 
            className="space-y-8"
            style={{
              animation: 'fade-up 0.6s ease-out forwards',
            }}
          >
            <div>
              <h2 className="font-mono text-xl font-semibold text-foreground mb-6">
                Let's Connect
              </h2>
              <p className="text-muted-foreground mb-8">
                I'm currently open to new opportunities and collaborations. 
                Whether you have a question, a project idea, or just want to chat about tech, 
                feel free to reach out.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <h3 className="font-mono text-sm font-semibold text-neon-lime uppercase">
                    Email
                  </h3>
                  <a 
                    href={socialLinks.email}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-contact-email"
                  >
                    pankaj@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-neon-pink/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-neon-pink" />
                </div>
                <div>
                  <h3 className="font-mono text-sm font-semibold text-neon-lime uppercase">
                    Location
                  </h3>
                  <p className="text-muted-foreground">
                    {aboutData.location}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-sm font-semibold text-neon-lime uppercase mb-4">
                Follow Me
              </h3>
              <div className="flex items-center gap-4">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                  aria-label="GitHub"
                  data-testid="link-contact-github"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                  aria-label="LinkedIn"
                  data-testid="link-contact-linkedin"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                  aria-label="Twitter"
                  data-testid="link-contact-twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div 
            className="bg-card border border-border rounded-lg p-8"
            style={{
              animation: 'fade-up 0.6s ease-out forwards',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-neon-lime/10 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-neon-lime" />
                </div>
                <h3 className="font-mono text-xl font-semibold text-neon-cyan mb-4">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsSubmitted(false)}
                  className="font-mono"
                  data-testid="button-send-another"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label 
                    htmlFor="name" 
                    className="font-mono text-xs uppercase tracking-wider text-neon-lime"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    {...register('name')}
                    className="bg-background border-border focus:border-neon-cyan"
                    data-testid="input-name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label 
                    htmlFor="email" 
                    className="font-mono text-xs uppercase tracking-wider text-neon-lime"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    {...register('email')}
                    className="bg-background border-border focus:border-neon-cyan"
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label 
                    htmlFor="message" 
                    className="font-mono text-xs uppercase tracking-wider text-neon-lime"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project or just say hello..."
                    rows={6}
                    {...register('message')}
                    className="bg-background border-border focus:border-neon-cyan resize-none"
                    data-testid="input-message"
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full font-mono uppercase tracking-wider"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? (
                    <>
                      <span className="animate-spin mr-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      </span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
