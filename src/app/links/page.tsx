import { CourseCard, type Course } from './course-card';
import { Users, Megaphone, Store, BrainCircuit, BarChart, Gem } from 'lucide-react';

const courses: Course[] = [
  {
    title: "Atendimento ao Cliente de Excelência",
    description: "Aprenda técnicas para encantar seus clientes e fidelizá-los, criando uma base de fãs para sua marca.",
    url: "#",
    icon: Users,
    category: "Atendimento"
  },
  {
    title: "Marketing Digital para Iniciantes",
    description: "Domine as ferramentas essenciais de marketing digital e impulsione a visibilidade do seu negócio online.",
    url: "#",
    icon: Megaphone,
    category: "Marketing"
  },
  {
    title: "Gestão de Varejo Moderno",
    description: "Estratégias para otimizar operações, gerenciar estoques e maximizar a lucratividade da sua loja.",
    url: "#",
    icon: Store,
    category: "Varejo"
  },
  {
    title: "Inteligência Emocional em Vendas",
    description: "Desenvolva habilidades para entender e influenciar clientes, construindo relações de confiança e fechando mais negócios.",
    url: "#",
    icon: BrainCircuit,
    category: "Vendas"
  },
  {
    title: "Análise de Dados para Varejo",
    description: "Utilize dados para tomar decisões mais inteligentes, prever tendências e personalizar a experiência de compra.",
    url: "#",
    icon: BarChart,
    category: "Dados"
  },
  {
    title: "Técnicas de Vendas e Negociação",
    description: "Aperfeiçoe sua abordagem de vendas com técnicas comprovadas para persuadir e negociar com maestria.",
    url: "#",
    icon: Gem,
    category: "Premium"
  },
];

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-primary font-headline text-3xl md:text-4xl font-bold uppercase tracking-wide">
          INVISTA EM SEU CONHECIMENTO E ACREDITE NO SEU POTENCIAL!
        </h1>
        <h2 className="text-muted-foreground font-headline text-lg md:text-xl uppercase mt-4 max-w-4xl mx-auto">
          A YOUCOM TE DÁ A DICA PRA SAIR NA FRENTE E CONQUISTAR AS FERRAMENTAS NECESSÁRIAS PARA ALAVANCAR AS SUAS VENDAS!
        </h2>
      </header>
      
      <main className="max-w-7xl mx-auto">
        <p className="mb-8 text-lg text-left">
          Escolha um dos temas abaixo para ampliar seus conhecimentos sobre atendimento ao cliente, marketing, varejo e muito mais!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </div>
      </main>
      <footer className="text-center mt-16 text-muted-foreground/80">
        <p>&copy; {new Date().getFullYear()} LinkLeap by YOUCOM. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
