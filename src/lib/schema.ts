import { z } from 'zod'

export const FormDataSchema = z.object({
  firstName: z.string(),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  country: z.string().min(1, 'Country is required'),
  street: z.string().min(1, 'Street is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zip: z.string().min(1, 'Zip is required')
})

// export const inscritionSchema = z.object({
//   id: z.string(),
//   nome: z.string(),
//   endereco: z.string(),
//   email: z.string(),
//   contacto: z.string(),
//   descricao: z.string(),
//   objetivos: z.string(),
//   senha: z.string(),
//   confirm_senha: z.string(),
//   recuperar_senha: z.string(),
//   userType: z.number(),
//   img_url: z.string(),
//   facebook_url: z.string(),
//   linkedin_url: z.string(),
//   instagran_url: z.string(),
//   localizacaoId: z.string()
// })

export const schema = z
  .object({
    //nome da instituicao
    id: z.string().optional(),
    // objetivos: z.array(z.string()).transform((v)=>JSON.stringify(v)),
    objetivos: z.string().optional(),
    nome: z
      .string()
      .min(3, {
        message: 'O nome da instituição deve ter pelo menos 3 caracteres.'
      })
      .max(100, {
        message: 'O nome da instituição deve ter no máximo 100 caracteres.'
      })
      .regex(/^[a-zA-Z0-9À-ÿ'.,\- ]+$/, {
        message:
          "O nome da instituição pode conter apenas letras, números, espaços e os caracteres '.', ',', '-' e ' '."
      }),

    endereco: z.string().min(9, 'O campo não pode estar vazio').optional(),

    email: z
      .string()
      .min(1, 'O campo não pode estar vazio')
      .email('Insira o seu email correctamente')
      .toLowerCase(),

    contacto: z
      .string()
      .min(1, 'O campo telefone não pode estar vazio')
      .length(9, { message: 'O número deve ter exatamente 9 dígitos.' }) // Verifica se tem exatamente 9 dígitos
      .regex(/^9\d{8}$/, {
        message: 'O número deve começar com 9 e conter apenas dígitos.'
      }) // Verifica se começa com 9 e tem apenas dígitos
      .transform(num => `+244${num}`),

    img_url: z.string().optional(),
    //nome do use admin
    descricao: z
      .string()
      .min(1, 'O campo não pode estar vazio')
      .min(4, 'Insira o seu nome correctamente')
      .transform(nome =>
        nome
          .trim()
          .split(' ')
          .map(word => word[0].toUpperCase() + word.slice(1))
          .join(' ')
      )
      .optional(),

    // objetivos:z.string(),

    senha: z
      .string()
      .min(1, 'O campo não pode estar vazio')
      .min(5, 'Palavra-passe muito fraca'),
    confirm_senha: z.string().min(1, 'O campo não pode estar vazio'),

    //#region campos comentados
    // tipoInstituicao: z
    //   .string({
    //     required_error: "Por favor seleciona o tipo de instituição",
    //   })
    //   .optional(),

    // educacao: z
    //   .string({
    //     required_error: "Por favor seleciona o tipo de educação",
    //   })
    //   .optional(),

    // siteInstituicao: z
    //   .string()
    //   .url("Site inválido")
    //   .min(1, "Campo obrigatório")
    //   .max(1000, "Máximo de 200 caracteres")
    //   .optional(),
    //#endregion

    facebook_url: z
      .string()
      .min(1, 'O URL do Facebook é obrigatório')
      .url('URL do Facebook inválido')
      .optional(),

    recuperar_senha: z.string().optional(),
    instagran_url: z
      .string()
      .min(1, 'O URL do Instagram é obrigatório')
      .url('URL do Instagram inválido')
      .optional(),
    userType: z.number().optional(),
    linkedin_url: z
      .string()
      .min(1, 'O URL do LinkedIn é obrigatório')
      .url('URL do LinkedIn inválido')
      .optional(),

    localizacaoId: z
      .string()
      .min(1, 'Campo obrigatório')
      .max(200, 'Máximo de 200 caracteres')

    // formandos: z.string({
    //   required_error: "Por favor, seleciona uma opção.",
    // }),
  })
  .refine(data => data.senha && /[0-9]/.test(data.senha), {
    message: 'A senha deve conter pelo menos um número',
    path: ['senha']
  })
  .refine(
    data =>
      data.senha && /[!@#$%^&*()_+[\]{};':"\\|,.<>\/?~-]/.test(data.senha),
    {
      message: 'A senha deve conter pelo menos um caractere especial',
      path: ['senha']
    }
  )
  .refine(data => data.senha === data.confirm_senha, {
    path: ['senhaConfirm'], // Local onde o erro será exibido
    message: 'Verifique, pois as palavras-passe não coincidem.'
  })
