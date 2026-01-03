# Sistema de Gerenciamento de Academia

## 📋 Sobre o Projeto

Sistema de gerenciamento de academia desenvolvido aplicando os princípios SOLID, garantindo um código limpo, manutenível e extensível.

## 🎯 Princípios SOLID Aplicados

### S - Single Responsibility Principle (Princípio da Responsabilidade Única)
Cada classe possui uma única responsabilidade bem definida:
- `Member`: Responsável pelos dados do membro
- `MemberRepository`: Responsável pela persistência de membros
- `PaymentService`: Responsável pelo processamento de pagamentos
- `NotificationService`: Responsável pelo envio de notificações
- `WorkoutPlanService`: Responsável pela criação de planos de treino

### O - Open/Closed Principle (Princípio Aberto/Fechado)
Classes abertas para extensão, mas fechadas para modificação:
- Interface `PaymentMethod` permite adicionar novos métodos de pagamento sem alterar código existente
- Interface `NotificationChannel` permite adicionar novos canais de notificação

### L - Liskov Substitution Principle (Princípio da Substituição de Liskov)
Subclasses podem substituir suas classes base sem quebrar funcionalidades:
- `CreditCardPayment`, `DebitCardPayment`, `PixPayment` implementam `PaymentMethod`
- `EmailNotification`, `SmsNotification`, `WhatsAppNotification` implementam `NotificationChannel`

### I - Interface Segregation Principle (Princípio da Segregação de Interface)
Interfaces específicas ao invés de genéricas:
- `IMemberRepository`: Operações de persistência
- `IPaymentProcessor`: Processamento de pagamentos
- `INotificationSender`: Envio de notificações
- `IWorkoutPlanner`: Criação de planos de treino

### D - Dependency Inversion Principle (Princípio da Inversão de Dependência)
Módulos de alto nível não dependem de módulos de baixo nível, ambos dependem de abstrações:
- `MemberService` depende de `IMemberRepository`, não de implementações concretas
- `GymFacade` depende de interfaces, permitindo injeção de dependências

## 🏗️ Arquitetura

```
src/
├── entities/          # Entidades de domínio
│   ├── Member.ts
│   ├── Payment.ts
│   └── WorkoutPlan.ts
├── interfaces/        # Contratos/Abstrações
│   ├── IMemberRepository.ts
│   ├── IPaymentProcessor.ts
│   ├── INotificationSender.ts
│   └── IWorkoutPlanner.ts
├── repositories/      # Implementações de persistência
│   └── MemberRepository.ts
├── services/          # Lógica de negócio
│   ├── PaymentService.ts
│   ├── NotificationService.ts
│   └── WorkoutPlanService.ts
├── payments/          # Métodos de pagamento
│   ├── CreditCardPayment.ts
│   ├── DebitCardPayment.ts
│   └── PixPayment.ts
├── notifications/     # Canais de notificação
│   ├── EmailNotification.ts
│   ├── SmsNotification.ts
│   └── WhatsAppNotification.ts
└── facades/           # Fachadas para simplificar uso
    └── GymFacade.ts
```

## 🚀 Funcionalidades

- ✅ Cadastro e gerenciamento de membros
- ✅ Processamento de pagamentos (Crédito, Débito, PIX)
- ✅ Notificações multi-canal (Email, SMS, WhatsApp)
- ✅ Criação de planos de treino personalizados
- ✅ Consulta de histórico de pagamentos
- ✅ Extensível para novos métodos de pagamento e notificação

## 💻 Tecnologias

- TypeScript
- Node.js
- Princípios SOLID
- Design Patterns (Repository, Facade, Strategy)

## 📦 Instalação

```bash
# Clone o repositório
git clone <url-do-repositório>

# Entre no diretório
cd aula10

# Instale as dependências
npm install

# Compile o TypeScript
npm run build

# Execute o projeto
npm start
```

## 🧪 Exemplo de Uso

```typescript
// Configuração dos serviços
const memberRepository = new MemberRepository();
const paymentService = new PaymentService();
const notificationService = new NotificationService();
const workoutService = new WorkoutPlanService();

// Criação da fachada
const gym = new GymFacade(
  memberRepository,
  paymentService,
  notificationService,
  workoutService
);

// Cadastro de novo membro
const newMember = gym.registerMember({
  name: "João Silva",
  email: "joao@email.com",
  phone: "11999999999",
  plan: "Premium"
});

// Processamento de pagamento
gym.processMemberPayment(
  newMember.id,
  299.90,
  new CreditCardPayment()
);

// Criação de plano de treino
gym.createWorkoutPlan(newMember.id, "beginner");
```

## 🎓 Benefícios do SOLID

1. **Manutenibilidade**: Código mais fácil de manter e evoluir
2. **Testabilidade**: Componentes isolados facilitam testes unitários
3. **Flexibilidade**: Fácil adicionar novas funcionalidades
4. **Reusabilidade**: Componentes podem ser reutilizados em diferentes contextos
5. **Baixo Acoplamento**: Componentes independentes e intercambiáveis

## 📝 Licença

MIT