import React, { useState } from "react";
import PageHeader from "../../../components/page_header.component";
import Validation from "../../../utils/validation.util";
import Alert from "../../../components/alert.component";
import FormInput from "../../../components/form/form_input.component";
import FormSelect from "../../../components/form/form_select.component";
import Form from "../../../components/form/form.component";
import Button from "../../../components/button/button.component";

import CardHeader from "../../../components/card/card_header.component";
import CardBody from "../../../components/card/card_body.component";
import CardFooter from "../../../components/card/card_footer.component";
import Card from "../../../components/card/card.component";

import Row from "../../../layouts/row.component";
import Column from "../../../layouts/column.component";
import SectionContent from "../../../layouts/section_content.layout";
import useFetch from "../../../hooks/use_fetch.hook";
import FormFile from "../../../components/form/form_file.component";
import HOUSEHOLD_IMPORT_ACTIONS_DATA from "../../../data/household_import_actions_options.data";
import { useSelector } from "react-redux";

const resource = "households/import";
const HouseholdsImport = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);

  const [formValues, setFormValues] = useState({
    program: "",
    file: { file: null, value: "", url: "", filename: "" },
    teamId: "",
    action: "",
  });

  const [formValidation, setFormValidation] = useState({
    program: "",
    file: "",
    teamId: "",
    action: "",
  });

  const [alert, setAlert] = useState({
    type: "success",
    message: "Usuario removido com sucesso",
    isVisible: false,
  });

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const options = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const [isLoadingTeams, teams] = useFetch(
    `${process.env.REACT_APP_API_URL}/teams?status_code=02`,
    options
  );

  const _onClearHandler = () => {
    setFormValues({
      program: "",
      file: "",
      teamId: "",
      action: "",
    });
    setFormValidation({
      program: "",
      file: "",
      action: "",
      teamId: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      program: "",
      file: "",
      teamId: "",
      action: "",
    };

    if (Validation.isEmpty(formValues.program)) {
      isValid = false;
      formErrors.program = "Programa invalido";
    } else {
      formErrors.program = "";
    }

    if (Validation.isEmpty(formValues.file)) {
      isValid = false;
      formErrors.file = "Ficheiro invalido";
    } else {
      formErrors.file = "";
    }

    if (Validation.isEmpty(formValues.teamId)) {
      isValid = false;
      formErrors.teamId = "Equipe invalida.";
    } else {
      formErrors.teamId = "";
    }

    if (Validation.isEmpty(formValues.action)) {
      isValid = false;
      formErrors.action = "Accao invalida";
    } else {
      formErrors.action = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSelectFileHandler = (e) => {
    let filename = e.target.files[0].name ?? "";

    setFormValues((currentValues) => {
      return {
        ...currentValues,
        [e.target.name]: {
          file: e.target.files[0],
          value: e.target.value,
          filename: filename,
        },
      };
    });
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    const formData = new FormData();

    formData.append("program", formValues.program);
    formData.append("file", formValues.file.file);
    formData.append("team_id", formValues.teamId);
    formData.append("action", formValues.action);

    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
          body: formData,
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setAlert({
          type: "success",
          message: data.message,
          isVisible: true,
        });

        _onClearHandler();
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
      }
    } catch (e) {
      console.log(e);
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <React.Fragment>
      <PageHeader
        title={"Importar Agregados Familiares"}
        showLoader={isLoading}
      />
      <SectionContent>
        <Row>
          <Column classNames={"col-md-12"}>
            {alert.isVisible && (
              <Alert type={alert.type} message={alert.message} />
            )}
          </Column>
        </Row>
        <Row>
          <Column classNames="col-md-12">
            <Form onSubmit={_onSubmitHandler} encType="multipart/form-data">
              <Card type={"light"}>
                <CardHeader title={"Formulario"} />
                <CardBody>
                  <Row>
                    <Column classNames="col-md-3">
                      <FormSelect
                        label={"Equipes"}
                        name={"teamId"}
                        id={"teamId"}
                        value={formValues.teamId}
                        onChange={_onChangeHandler}
                        error={formValidation.teamId}
                        options={teams}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Programa"}
                        type={"text"}
                        name={"program"}
                        id={"program"}
                        value={formValues.program}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o program"}
                        error={formValidation.program}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormFile
                        label={"Ficheiro"}
                        name={"file"}
                        id={"file"}
                        value={formValues.file.value}
                        url={formValues.file.url}
                        onChange={_onSelectFileHandler}
                        error={formValidation.file}
                        filename={formValues.file.filename}
                        accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormSelect
                        label={"Accao"}
                        name={"action"}
                        id={"action"}
                        value={formValues.action}
                        onChange={_onChangeHandler}
                        error={formValidation.action}
                        options={HOUSEHOLD_IMPORT_ACTIONS_DATA}
                      />
                    </Column>
                  </Row>
                </CardBody>
                <CardFooter>
                  <Button
                    type={"submit"}
                    typeClass={"success"}
                    icon={"upload"}
                    title={"Importar"}
                  />{" "}
                  <Button
                    type={"button"}
                    typeClass={"light"}
                    icon={"arrows-rotate"}
                    title={"Limpar"}
                    onClick={_onClearHandler}
                  />
                </CardFooter>
              </Card>
            </Form>
          </Column>
        </Row>
      </SectionContent>
    </React.Fragment>
  );
};

export default HouseholdsImport;
