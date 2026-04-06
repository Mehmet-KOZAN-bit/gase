"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { submitQuoteRequest } from "@/app/(public)/contact/actions"

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = async (data: any) => {
    setIsSubmitting(true)
    try {
      await submitQuoteRequest(data)
      reset()
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 4000)
    } catch (e) {
      console.error(e)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-xl bg-accent/5 p-6 shadow-sm border border-accent/20">
      <h3 className="text-2xl font-bold mb-2 text-foreground">Teklif İsteyin</h3>
      <p className="text-sm text-muted-foreground mb-6">Proje gereksinimlerinizi açıklayın ve size özel bir tahmin gönderelim.</p>
      
      {isSuccess ? (
        <div className="p-4 mb-6 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400" role="alert">
          <span className="font-medium">Başarılı!</span> Teklif talebiniz alındı. Ekibimiz kısa süre içinde sizinle iletişime geçecektir.
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="quote-name" className="text-sm font-medium leading-none text-foreground">
              Ad Soyad
            </label>
            <input
              id="quote-name"
              {...register("name", { required: true })}
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              placeholder="Ahmet Yılmaz"
            />
            {errors.name && <span className="text-xs text-red-500">Bu alan zorunludur</span>}
          </div>
          
          <div className="space-y-2">
            <label htmlFor="quote-phone" className="text-sm font-medium leading-none text-foreground">
              Telefon Numarası
            </label>
            <input
              id="quote-phone"
              {...register("phone", { required: true })}
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              placeholder="+90 (555) 000 0000"
            />
            {errors.phone && <span className="text-xs text-red-500">Bu alan zorunludur</span>}
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="service" className="text-sm font-medium leading-none text-foreground">
            Hizmet Türü
          </label>
          <select
            id="service"
            {...register("service", { required: true })}
            className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            defaultValue=""
          >
            <option value="" disabled>Bir hizmet seçin</option>
            <option value="pipe">Boru Montajı</option>
            <option value="welding">Kaynak Hizmetleri</option>
            <option value="steel">Çelik Konstrüksiyon</option>
            <option value="maintenance">Bakım ve Onarım</option>
            <option value="other">Diğer</option>
          </select>
          {errors.service && <span className="text-xs text-red-500">Lütfen bir hizmet türü seçin</span>}
        </div>
        
        <div className="space-y-2">
          <label htmlFor="details" className="text-sm font-medium leading-none text-foreground">
            Proje Detayları
          </label>
          <textarea
            id="details"
            {...register("details", { required: true })}
            className="flex min-h-[120px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            placeholder="Lütfen projenizin ölçeği, zaman çizelgesi ve konumu hakkında ayrıntılar verin..."
          />
          {errors.details && <span className="text-xs text-red-500">Bu alan zorunludur</span>}
        </div>
        
        <Button
          type="submit"
          className="w-full text-base h-12 mt-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Gönderiliyor..." : "Teklifimi Al"}
        </Button>
      </form>
    </div>
  )
}
