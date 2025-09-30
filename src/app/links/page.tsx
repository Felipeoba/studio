import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import Image from 'next/image';

interface CourseLink {
  theme: string;
  institution: string;
  url: string;
}

const courseLinks: CourseLink[] = [
  {
    theme: 'Atendimento ao cliente',
    institution: 'SEBRAE',
    url: 'https://sebrae.com.br/sites/PortalSebrae/cursosonline/atendimento-ao-cliente%2C0b3a0e7df4539910VgnVCM1000001b00320aRCRD?utm_source=chatgpt.com',
  },
  {
    theme: 'Qualidade do atendimento ao cliente',
    institution: 'SEBRAE',
    url: 'https://sebrae.com.br/sites/PortalSebrae/cursosonline/qualidade-no-atendimento-ao-cliente%2Cb680b8a6a28bb610VgnVCM1000004c00210aRCRD?utm_source=chatgpt.com',
  },
  {
    theme: 'Vendas no Varejo',
    institution: 'UP CURSOS',
    url: 'https://upcursosgratis.com.br/curso-online-gratis/vendas-no-varejo?utm_source=chatgpt.com',
  },
  {
    theme: 'Consultor de Varejo',
    institution: 'APOIA',
    url: 'https://www.apoia.com.br/cursos/cursos-de-varejo/curso-de-consultor-de-varejo-b2bc6/?utm_source=chatgpt.com',
  },
  {
    theme: 'Gestão de Atacado e Varejo',
    institution: 'UNIEDUCAR',
    url: 'https://unieducar.org.br/catalogo/curso-gratis/gestao-de-atacado-e-varejo-gratuito-0?utm_source=chatgpt.com',
  },
  {
    theme: 'Marketing de Varejo',
    institution: 'EDUNE CURSOS',
    url: 'https://www.edunecursos.com.br/curso/marketing-de-varejo?utm_source=chatgpt.com',
  },
  {
    theme: 'Técnicas de Vendas',
    institution: 'EDUNE CURSOS',
    url: 'https://www.edunecursos.com.br/curso/curso-online-gratuito-tecnicas-de-vendas?utm_source=chatgpt.com',
  },
  {
    theme: 'Estratégia De Venda Para Varejo',
    institution: 'SIMPLIFICA',
    url: 'https://www.cursosimplifica.com.br/curso/estrategia-de-venda-para-varejo?utm_source=chatgpt.com',
  },
  {
    theme: 'Merchandising',
    institution: 'PENSAR CURSOS',
    url: 'https://www.pensarcursos.com.br/curso/merchandising?utm_source=google&utm_medium=&utm_campaign=21555048388&utm_content=&utm_term=&gad_source=1&gad_campaignid=21544821297&gbraid=0AAAAAD3Ezt1iWHc_dDwn0sGm9IMWduRby&gclid=Cj0KCQjw3OjGBhDYARIsADd-uX5bPm7quOZssHyUh2D1xcWx37gu0oWl-6q8cugBeWXvsgdn3PrHpdcaApRKEALw_wcB#google_vignette',
  },
  {
    theme: 'Pesquisa de Mercado',
    institution: 'PRIME CURSOS',
    url: 'https://www.primecursos.com.br/pesquisa-de-mercado/',
  },
  {
    theme: 'Atendimento ao cliente - VIDEOS',
    institution: 'SEBRAE',
    url: 'https://sebrae.com.br/sites/PortalSebrae/ufs/ba/videos/v%C3%ADdeos/como-atender-bem-o-cliente-7-dicas-simples-e-r%C3%A1pidas-para-aplicar-no-seu-neg%C3%B3cio-com-erik-penna%2Cefce8ce1d469f810VgnVCM1000001b00320aRCRD',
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
        
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold text-card-foreground">TEMA / CURSO</TableHead>
                <TableHead className="font-bold text-card-foreground">INSTITUIÇÃO</TableHead>
                <TableHead className="font-bold text-card-foreground text-right">LINK DE ACESSO</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courseLinks.map((link, index) => (
                <TableRow key={index}>
                  <TableCell>{link.theme}</TableCell>
                  <TableCell>{link.institution}</TableCell>
                  <TableCell className="text-right">
                    <Button asChild size="sm">
                      <Link href={link.url} target="_blank" rel="noopener noreferrer">Acessar</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <div className="text-center mt-12">
          <p className="text-primary text-2xl font-bold uppercase">
            BONS ESTUDOS!
          </p>
        </div>
        <div className="flex justify-center mt-8">
          <Image
            src="/logo-2.png"
            alt="Youcom Logo"
            width={150}
            height={75}
          />
        </div>
        <div className="text-center mt-2">
          <p className="text-sm text-muted-foreground/90">FLP - 2025</p>
        </div>
      </main>
      <footer className="text-center mt-16 text-muted-foreground/80">
        <p>&copy; {new Date().getFullYear()} LinkLeap by YOUCOM. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
