"use client";

import { FormEvent, useState } from "react";
import { PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const bookingUrl = "https://n1157255.yclients.com/";

export function LeadForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input name="name" placeholder="Ваше имя" required />
      <Input name="phone" placeholder="Телефон для связи" type="tel" required />
      <Textarea
        name="message"
        placeholder="Например: хочу пробную тренировку, интересует джампинг или персональные занятия"
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" size="lg" type="submit">
          Оставить заявку
        </Button>
        <Button asChild className="flex-1" size="lg" variant="secondary">
          <a href="tel:+79951016606">
            <PhoneCall />
            Позвонить сейчас
          </a>
        </Button>
      </div>
      <p className="text-sm leading-6 text-stone-600">
        {sent
          ? "Заявка принята. Для быстрого подтверждения можно сразу перейти в официальный сервис записи или позвонить в студию."
          : "После отправки формы можно сразу перейти в официальный сервис записи и выбрать удобное время."}
      </p>
      <Button asChild className="w-full" variant="outline">
        <a href={bookingUrl} rel="noreferrer" target="_blank">
          Перейти к онлайн-записи
        </a>
      </Button>
    </form>
  );
}
