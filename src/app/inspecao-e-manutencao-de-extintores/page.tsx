import ServicePage from '@/components/servicos/ServicePage';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata('/inspecao-e-manutencao-de-extintores');

export default function Page() {
  return <ServicePage path="/inspecao-e-manutencao-de-extintores" />;
}
