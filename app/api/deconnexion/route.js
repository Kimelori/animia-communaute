import { fermerSession } from '@/lib/auth';
import { redirige } from '@/lib/util';
export async function POST(req) { await fermerSession(); return redirige('/', req); }
