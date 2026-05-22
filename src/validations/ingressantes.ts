import * as yup from "yup";
import { courses } from "../data/courses";
import { states } from "../data/states";
import type { StateKey } from "../interfaces/states.interfaces";

export type IngressantesForm = yup.InferType<typeof ingressantesSchema>;

const stateOptions = Object.keys(states) as StateKey[];

export const ingressantesSchema = yup.object({
  name: yup.string().trim().required("Nome obrigatório"),
  course: yup
    .string()
    .required("Curso obrigatório")
    .oneOf(courses, "Curso inválido"),
  stateName: yup
    .string()
    .required("Estado obrigatório")
    .oneOf(stateOptions, "Estado inválido"),
  city: yup
    .string()
    .required("Cidade obrigatória")
    .test(
      "city-to-state",
      "Cidade inválida para o estado selecionado",
      function (city) {
        const { stateName } = this.parent as { stateName?: StateKey };
        if (!stateName || !city) return true;
        const cities = states[stateName];
        return cities.includes(city);
      },
    ),
});
