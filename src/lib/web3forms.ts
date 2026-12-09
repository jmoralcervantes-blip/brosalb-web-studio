// Envío de formularios por Web3Forms (llegan al email de Brosalb). La clave es pública: solo permite enviar a ese email.
export const WEB3FORMS_ACCESS_KEY = 'bd91d6ef-0b84-48be-aeee-0c988262a58d';

export async function enviarWeb3Forms(campos: Record<string, string>) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, from_name: 'Web Brosalb', ...campos }),
  });
  const result = await res.json().catch(() => null);
  return Boolean(res.ok && result?.success);
}
