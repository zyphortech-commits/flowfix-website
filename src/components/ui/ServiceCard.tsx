import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
}

export default function ServiceCard({
  title,
  description,
  href,
  icon,
}: ServiceCardProps) {
  return (
    <Card className="flex flex-col h-full transition-all hover:shadow-lg group">
      <CardHeader>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          {icon || <Wrench className="w-6 h-6" />}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 text-muted-foreground">
        <p>{description}</p>
      </CardContent>
      <CardFooter>
        <Link
          href={href}
          className="text-primary font-medium flex items-center group-hover:text-secondary transition-colors"
        >
          Learn More{" "}
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </CardFooter>
    </Card>
  );
}
