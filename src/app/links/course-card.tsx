import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface Course {
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
  category: string;
}

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const Icon = course.icon;
  return (
    <Card className="flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader className="flex-row items-start gap-4 space-y-0">
        <div className="bg-primary/10 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg font-bold font-headline">{course.title}</CardTitle>
          <Badge variant="outline" className="mt-1 font-semibold">{course.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{course.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full font-bold">
          <Link href={course.url}>Saber mais</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

// Added Card to this import to be used in links/page.tsx
export { Card };
