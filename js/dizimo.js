// Copiar chave PIX
function copiarPixKey() {
  const pixKey = document.getElementById('pixKey').textContent;
  const feedback = document.getElementById('copyFeedback');
  
  navigator.clipboard.writeText(pixKey).then(() => {
    feedback.style.display = 'block';
    setTimeout(() => {
      feedback.style.display = 'none';
    }, 3000);
  }).catch(err => {
    console.error('Erro ao copiar:', err);
    // Fallback para navegadores antigos
    const textArea = document.createElement('textarea');
    textArea.value = pixKey;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    feedback.style.display = 'block';
    setTimeout(() => {
      feedback.style.display = 'none';
    }, 3000);
  });
}

// Formatadores de entrada
function formatarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  if (cpf.length > 11) cpf = cpf.slice(0, 11);
  if (cpf.length <= 3) return cpf;
  if (cpf.length <= 6) return cpf.slice(0, 3) + '.' + cpf.slice(3);
  if (cpf.length <= 9) return cpf.slice(0, 3) + '.' + cpf.slice(3, 6) + '.' + cpf.slice(6);
  return cpf.slice(0, 3) + '.' + cpf.slice(3, 6) + '.' + cpf.slice(6, 9) + '-' + cpf.slice(9);
}

function formatarTelefone(tel) {
  tel = tel.replace(/\D/g, '');
  if (tel.length > 11) tel = tel.slice(0, 11);
  if (tel.length <= 2) return tel;
  if (tel.length <= 7) return '(' + tel.slice(0, 2) + ') ' + tel.slice(2);
  return '(' + tel.slice(0, 2) + ') ' + tel.slice(2, 7) + '-' + tel.slice(7);
}

function formatarCEP(cep) {
  cep = cep.replace(/\D/g, '');
  if (cep.length > 8) cep = cep.slice(0, 8);
  if (cep.length <= 5) return cep;
  return cep.slice(0, 5) + '-' + cep.slice(5);
}

// Event listeners para formatação
document.addEventListener('DOMContentLoaded', () => {
  const cpfInput = document.getElementById('cpf');
  const telefoneInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');

  if (cpfInput) {
    cpfInput.addEventListener('input', (e) => {
      e.target.value = formatarCPF(e.target.value);
    });
  }

  if (telefoneInput) {
    telefoneInput.addEventListener('input', (e) => {
      e.target.value = formatarTelefone(e.target.value);
    });
  }

  if (cepInput) {
    cepInput.addEventListener('input', (e) => {
      e.target.value = formatarCEP(e.target.value);
    });
  }

  // Adiciona o ano atual ao footer
  document.getElementById('year').textContent = new Date().getFullYear();
});

// Envio do formulário
function handleSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  
  // Coleta dados do formulário
  const dados = {
    nome: formData.get('nome'),
    cpf: formData.get('cpf'),
    email: formData.get('email'),
    telefone: formData.get('telefone'),
    dataNascimento: formData.get('dataNascimento'),
    endereco: formData.get('endereco'),
    numero: formData.get('numero'),
    complemento: formData.get('complemento'),
    bairro: formData.get('bairro'),
    cidade: formData.get('cidade'),
    uf: formData.get('uf'),
    cep: formData.get('cep'),
    mensagem: formData.get('mensagem')
  };

  // Validação básica
  if (!dados.nome || !dados.cpf || !dados.email || !dados.endereco || !dados.numero || !dados.bairro || !dados.cidade || !dados.uf || !dados.cep) {
    alert('Por favor, preencha todos os campos obrigatórios (*)');
    return;
  }

  // Validação de CPF (formato)
  const cpfLimpo = dados.cpf.replace(/\D/g, '');
  if (cpfLimpo.length !== 11) {
    alert('CPF deve conter 11 dígitos');
    return;
  }

  // Validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(dados.email)) {
    alert('E-mail inválido');
    return;
  }

  // Aqui você deve adicionar a lógica para enviar os dados
  // Por exemplo, via fetch para um backend ou serviço de email
  console.log('Dados do formulário:', dados);
  
  // Simular envio bem-sucedido
  alert('Cadastro realizado com sucesso! Você será contatado em breve.');
  form.reset();
}
