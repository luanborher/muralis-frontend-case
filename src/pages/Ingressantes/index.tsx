import { useEffect, useMemo, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { courses } from "../../data/courses";
import { states } from "../../data/states";
import { SuccessModal } from "../../components/SuccessModal";
import { Select } from "../../components/Select";
import { Input } from "../../components/Input";
import type { SelectOption } from "../../interfaces/select.interfaces";
import type { StateKey } from "../../interfaces/states.interfaces";
import {
  ingressantesSchema,
  type IngressantesForm
} from "../../validations/ingressantes";
import {
  Actions,
  Button,
  Card,
  CardBody,
  CardHeader,
  Page,
} from "./styles";

const stateOptions = Object.keys(states) as StateKey[];

export function Ingressantes() {
  const navigate = useNavigate();
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IngressantesForm>({
    resolver: yupResolver(ingressantesSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      course: "",
      stateName: undefined,
      city: ""
    }
  });

  const stateName = useWatch({
    control,
    name: "stateName"
  });

  const courseOptions: SelectOption[] = courses.map((course) => ({
    label: course,
    value: course
  }));

  const stateSelectOptions: SelectOption[] = stateOptions.map((state) => ({
    label: state,
    value: state
  }));

  const cities = useMemo(() => {
    if (!stateName) {
      return [];
    }

    return states[stateName as StateKey] ?? [];
  }, [stateName]);

  const cityOptions: SelectOption[] = cities.map((city) => ({
    label: city,
    value: city
  }));

  useEffect(() => {
    setValue("city", "");
  }, [stateName, setValue]);

  function onSubmit(data: IngressantesForm) {
    try {
      console.log(data);
      reset();
      setIsSuccessOpen(true);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Page>
      <Card>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>Cadastro de Ingressantes</CardHeader>

          <CardBody>
            <Input
              id="name"
              label="Nome"
              placeholder="Digite o nome"
              error={errors.name?.message}
              {...register("name")}
            />

            <Controller
              name="course"
              control={control}
              render={({ field }) => (
                <Select
                  id="course"
                  label="Curso"
                  options={courseOptions}
                  value={
                    courseOptions.find(
                      (option) => option.value === field.value
                    ) ?? null
                  }
                  onChange={(option) =>
                    field.onChange(option?.value ?? "")
                  }
                  onBlur={field.onBlur}
                  placeholder="Selecione"
                  error={errors.course?.message}
                />
              )}
            />

            <Controller
              name="stateName"
              control={control}
              render={({ field }) => (
                <Select
                  id="stateName"
                  label="Estado"
                  options={stateSelectOptions}
                  value={
                    stateSelectOptions.find(
                      (option) => option.value === field.value
                    ) ?? null
                  }
                  onChange={(option) =>
                    field.onChange(option?.value ?? "")
                  }
                  onBlur={field.onBlur}
                  placeholder="Selecione"
                  error={errors.stateName?.message}
                />
              )}
            />

            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Select
                  id="city"
                  label="Cidade"
                  options={cityOptions}
                  value={
                    cityOptions.find(
                      (option) => option.value === field.value
                    ) ?? null
                  }
                  onChange={(option) =>
                    field.onChange(option?.value ?? "")
                  }
                  onBlur={field.onBlur}
                  placeholder="Selecione"
                  isDisabled={!stateName || cities.length === 0}
                  error={errors.city?.message}
                />
              )}
            />
          </CardBody>

          <Actions>
            <Button
              type="button"
              $variant="secondary"
              onClick={() => navigate("/dashboard")}
            >
              Voltar
            </Button>

            <Button type="submit">Gravar</Button>
          </Actions>
        </form>
      </Card>

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </Page>
  );
}