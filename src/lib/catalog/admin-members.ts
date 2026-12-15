import type { AdminClient } from './admin-session';
import { catalogServiceClient } from './catalog-server';
import type { CatalogRole } from './catalog-server';
import { isValidCatalogPassword, MAX_PASSWORD_BYTES, MIN_PASSWORD_LENGTH } from './password-rules';

export const ROLE_LABELS: Record<CatalogRole, string> = { admin: 'Administrador', employee: 'Funcionário' };

export function isCatalogRole(value: unknown): value is CatalogRole {
  return value === 'admin' || value === 'employee';
}

export async function createCatalogMember(form: FormData, administratorId: string, session: AdminClient) {
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const password = form.get('password');
  const role = form.get('role');
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !isCatalogRole(role)) {
    return 'Informe um e-mail válido e selecione um perfil.';
  }
  if (!isValidCatalogPassword(password)) {
    return `Use uma senha inicial de pelo menos ${MIN_PASSWORD_LENGTH} caracteres. O limite é de ${MAX_PASSWORD_BYTES} bytes.`;
  }

  const client = catalogServiceClient();
  if (!client) return 'O cadastro de usuários está indisponível no momento.';

  const { data, error } = await client.auth.admin.createUser({
    email, password, email_confirm: true,
    app_metadata: { locamais_provisioning: { creator: administratorId, role } },
  });
  if (!error && data.user) {
    const { data: member } = await session.rpc('locamais_list_members').eq('user_id', data.user.id).maybeSingle();
    if (member?.role === role && member.active) return null;
  }
  if (error?.code === 'email_exists' || error?.code === 'user_already_exists') {
    return 'Este e-mail já está em uso. Confira a lista de usuários ou informe outro e-mail.';
  }
  return 'Não foi possível confirmar a criação da conta. Confira a lista de usuários antes de tentar novamente.';
}
