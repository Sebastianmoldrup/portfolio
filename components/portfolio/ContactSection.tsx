import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold">Kontakt</h2>

        <form className="space-y-4">
          <Input placeholder="Navn" />
          <Input placeholder="E-post" />
          <Textarea placeholder="Melding..." />
          <Button type="submit" className="w-full">
            Send melding
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
