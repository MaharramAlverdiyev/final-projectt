import * as yup from "yup";

const FormLogin = yup.object({
  email: yup
    .string()
    .email("Düzgün e-mail daxil edin")
    .required("Zəhmət olmasa e-mail daxil edin"),
  password: yup
    .string()
    .required("Şifrə tələb olunur")
    .min(8, "Şifrə ən az 8 simvol olmalıdır")
    .matches(/[a-z]/, "Şifrə ən az bir kiçik hərf içerməlidir")
    .matches(/[A-Z]/, "Şifrə ən az bir böyük hərf içerməlidir")
    .matches(/[0-9]/, "Şifrə ən az bir rəqəm içerməlidir"),
});

export default FormLogin;
