"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  budgetOptions,
  contactSchema,
  timelineOptions,
} from "@/lib/contact-schema";
import { siteConfig } from "@/lib/data/content";

export function ContactForm({ defaultMessage = "" }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      budget: "",
      timeline: "",
      message: defaultMessage,
      website: "",
    },
  });

  useEffect(() => {
    if (defaultMessage) {
      form.setValue("message", defaultMessage);
    }
  }, [defaultMessage, form]);

  async function onSubmit(values, event) {
    setIsSubmitting(true);
    setWhatsappUrl("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // timeStamp is the time since the page was opened, for the spam check
        body: JSON.stringify({
          ...values,
          page: window.location.pathname,
          elapsed: event.timeStamp,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast.success(
        "Message sent successfully! We will get back to you soon.",
        {
          position: "top-right",
        },
      );
      form.reset();
    } catch {
      const text = `Name: ${values.name}\nCompany: ${values.company || "-"}\nPhone: ${values.phone}\n\n${values.message}`;
      setWhatsappUrl(
        `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      );
      toast.error("Your message could not be sent. Please try again.", {
        position: "top-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  // Common input classes for a premium look
  const inputClassName =
    "bg-white border-slate-200 focus-visible:ring-primary focus-visible:border-primary shadow-sm h-12 rounded-xl text-slate-800 placeholder:text-slate-400 transition-all duration-300";

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <input
            type="text"
            {...form.register("website")}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 font-semibold ml-1">
                Name <span className="text-orange-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="John Doe"
                  className={inputClassName}
                  {...field}
                />
              </FormControl>
              <FormMessage className="ml-1 text-red-500" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 font-semibold ml-1">
                Company Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Acme Corp"
                  className={inputClassName}
                  {...field}
                />
              </FormControl>
              <FormMessage className="ml-1 text-red-500" />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-semibold ml-1">
                  Email <span className="text-orange-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="john@example.com"
                    className={inputClassName}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="ml-1 text-red-500" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-semibold ml-1">
                  Tel/WhatsApp <span className="text-orange-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="+92-323-XXXXXXX"
                    className={inputClassName}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="ml-1 text-red-500" />
              </FormItem>
            )}
          />
          {[
            ["budget", "Budget", budgetOptions],
            ["timeline", "When do you need it?", timelineOptions],
          ].map(([name, label, options]) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-semibold ml-1">
                    {label}
                  </FormLabel>
                  <FormControl>
                    <select
                      className={`${inputClassName} w-full border px-3 text-base md:text-sm outline-none focus-visible:ring-[3px]`}
                      {...field}
                    >
                      <option value="">Select (optional)</option>
                      {options.map(([value, text]) => (
                        <option key={value} value={value}>
                          {text}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                </FormItem>
              )}
            />
          ))}
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 font-semibold ml-1">
                Message <span className="text-orange-500">*</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="How can we help you?"
                  className="bg-white border-slate-200 focus-visible:ring-primary focus-visible:border-primary shadow-sm min-h-[140px] rounded-2xl p-4 text-slate-800 placeholder:text-slate-400 transition-all duration-300 resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage className="ml-1 text-red-500" />
            </FormItem>
          )}
        />
        {whatsappUrl && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            Your message could not be sent. Please try again, or{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              send it to us on WhatsApp
            </a>
            .
          </p>
        )}
        <Button
          type="submit"
          className="w-full h-14 text-base font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 bg-primary hover:bg-primary/90 text-white mt-4"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Send Request
              <Send className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
