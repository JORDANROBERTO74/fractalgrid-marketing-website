"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EmailFormData {
  email: string;
}

export const EmailCaptureForm = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EmailFormData>();

  const onSubmit = async (data: EmailFormData) => {
    setStatus("loading");
    
    // Simular envío (reemplazar con API real)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Email submitted:", data.email);
    setStatus("success");
    
    // Reset después de 3 segundos
    setTimeout(() => {
      reset();
      setStatus("idle");
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-start justify-center gap-4 max-w-xl mx-auto">
      <div className="w-full relative">
        <Input
          type="email"
          placeholder="Business Email*"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          className={`w-full h-12 rounded bg-white text-navy-900 placeholder:text-gray-500 px-4 transition-all ${
            errors.email 
              ? "border-2 border-red-500 focus:ring-red-500" 
              : "focus:ring-2 focus:ring-sage-500 border-none"
          } ${status === "success" ? "border-2 border-green-500" : ""}`}
          disabled={status === "loading" || status === "success"}
          aria-label="Email address"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        <AnimatePresence>
          {errors.email && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute left-0 -bottom-6 flex items-center gap-1 text-red-500 text-xs"
              id="email-error"
              role="alert"
            >
              <AlertCircle className="h-3 w-3" />
              {errors.email.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <Button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className={`w-full sm:w-auto h-12 px-8 rounded font-semibold whitespace-nowrap transition-all duration-300 ${
          status === "success"
            ? "bg-green-500 text-white border-green-500 hover:bg-green-600"
            : "border border-white bg-transparent text-white hover:bg-white hover:text-navy-900"
        }`}
        aria-label="Get a demo"
      >
        <AnimatePresence mode="wait">
          {status === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </motion.div>
          )}
          {status === "success" && (
            <motion.div
              key="success"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Sent!</span>
            </motion.div>
          )}
          {(status === "idle" || status === "error") && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Get a Demo
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </form>
  );
};
