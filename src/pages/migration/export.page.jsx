import PageHeader from "../../components/page_header.component";
import Alert from "../../components/alert.component";
import SectionContent from "../../layouts/section_content.layout";
import Column from "../../layouts/column.component";
import Row from "../../layouts/row.component";
import CardHeader from "../../components/card/card_header.component";
import CardBody from "../../components/card/card_body.component";
import CardFooter from "../../components/card/card_footer.component";
import Card from "../../components/card/card.component";
import Button from "../../components/button/button.component";
import React, { useState } from "react";
import Validation from "../../utils/validation.util";
import useFetch from "../../hooks/use_fetch.hook";
import Form from "../../components/form/form.component";
import FormSelect from "../../components/form/form_select.component";
import LIST_FORMAT_OPTIONS_DATA from "../../data/list_formats_options.data";
import { useSelector } from "react-redux";

const resource = "migration/export";

const MigrationExportIndex = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formValues, setFormValues] = useState({
    teamId: "",
    formId: "",
    listFormat: "",
  });

  const [formValidation, setFormValidation] = useState({
    teamId: "",
    formId: "",
    listFormat: "",
  });

  const [alert, setAlert] = useState({
    type: "",
    message: "",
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

  const [isLoadingForms, forms] = useFetch(
    `${process.env.REACT_APP_API_URL}/forms?status_code=02`,
    options
  );

  const _onClearHandler = () => {
    setFormValues({
      teamId: "",
      formId: "",
      listFormat: "",
    });
    setFormValidation({
      teamId: "",
      formId: "",
      listFormat: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      teamId: "",
      formId: "",
      listFormat: "",
    };

    if (Validation.isEmpty(formValues.teamId)) {
      isValid = false;
      formErrors.teamId = "Equipe invalida.";
    } else {
      formErrors.teamId = "";
    }

    if (Validation.isEmpty(formValues.formId)) {
      isValid = false;
      formErrors.formId = "Formulario invalido.";
    } else {
      formErrors.formId = "";
    }

    if (Validation.isEmpty(formValues.listFormat)) {
      isValid = false;
      formErrors.listFormat = "Formato invalido.";
    } else {
      formErrors.listFormat = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    const formData = new FormData();

    formData.append("team_id", formValues.teamId);
    formData.append("form_id", formValues.formId);
    formData.append("list_format", formValues.listFormat);

    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          method: "POST",
          body: formData,
        }
      );

      const blob = await response.blob();

      const file = window.URL.createObjectURL(blob);

      window.location.assign(file);
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <React.Fragment>
      <PageHeader title={"Exportar listas"} showLoader={isLoading} />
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
                    <Column classNames="col-md-4">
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
                    <Column classNames="col-md-4">
                      <FormSelect
                        label={"Formulario"}
                        name={"formId"}
                        id={"formId"}
                        value={formValues.formId}
                        onChange={_onChangeHandler}
                        error={formValidation.formId}
                        options={forms}
                      />
                    </Column>
                    <Column classNames="col-md-4">
                      <FormSelect
                        label={"Formato"}
                        name={"listFormat"}
                        id={"listFormat"}
                        value={formValues.listFormat}
                        onChange={_onChangeHandler}
                        error={formValidation.listFormat}
                        options={LIST_FORMAT_OPTIONS_DATA}
                      />
                    </Column>
                  </Row>
                </CardBody>
                <CardFooter>
                  <Button
                    type={"submit"}
                    typeClass={"success"}
                    icon={"download"}
                    title={"Exportar"}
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

export default MigrationExportIndex;
