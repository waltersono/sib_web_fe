import React, { useEffect, useState } from "react";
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
import FormTextArea from "../../../components/form/form_textarea.component";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const resource = "instances";
const InstancesEdit = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({
    type: "",
    message: "",
    isVisible: false,
  });

  const [formValues, setFormValues] = useState({
    formName: "",
    startTimestamp: "",
    finishTimestamp: "",
    formKey: "",
    photoPath: "",
    data: "",
    teamId: "",
    technicianId: "",
  });

  const [formValidation, setFormValidation] = useState({
    formName: "",
    startTimestamp: "",
    finishTimestamp: "",
    formKey: "",
    photoPath: "",
    data: "",
    teamId: "",
    technicianId: "",
  });

  const [fields, setFields] = useState([]);

  const [technicians, setTechnicians] = useState([]);

  const options = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const [isLoadingForm, forms] = useFetch(
    `${process.env.REACT_APP_API_URL}/forms`,
    options
  );

  const [isLoadingTeams, teams] = useFetch(
    `${process.env.REACT_APP_API_URL}/teams?status_code=02`,
    options
  );

  const params = useParams();

  const _fetchTechnicians = async (teamId) => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/team_users?team_id=${teamId}`;

    try {
      const result = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await result.json();

      if (data.status === "success") {
        const users = data.data.map((element) => {
          element.user.designation = `${element.user.first_name} ${element.user.last_name}`;
          return element.user;
        });

        setTechnicians(users);
      } else {
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    _fetchTechnicians(formValues.teamId);
  }, [formValues.teamId]);

  useEffect(() => {
    if (formValues.formKey !== "") {
      _fetchFields(formValues.formKey);
    }
  }, [formValues.formKey]);

  const fetchResource = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setFormValues({
          formName: data.data.form_name,
          startTimestamp: data.data.start_timestamp,
          finishTimestamp: data.data.finish_timestamp,
          formKey: data.data.form_key,
          photoPath: data.data.photo_path,
          data: JSON.parse(data.data.data),
          teamId: data.data.team_id,
          technicianId: data.data.created_by,
        });
      } else {
        console.log(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResource();
  }, []);

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onChangeDataHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, data: JSON.parse(e.target.value) };
    });
  };

  const _onClearHandler = () => {
    setFormValues({
      formName: "",
      startTimestamp: "",
      finishTimestamp: "",
      formKey: "",
      photoPath: "",
      data: "",
      teamId: "",
      technicianId: "",
    });
    setFormValidation({
      formName: "",
      startTimestamp: "",
      finishTimestamp: "",
      formKey: "",
      photoPath: "",
      data: "",
      teamId: "",
      technicianId: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      formName: "",
      startTimestamp: "",
      finishTimestamp: "",
      formKey: "",
      photoPath: "",
      data: "",
      teamId: "",
      technicianId: "",
    };

    if (Validation.isEmpty(formValues.formName)) {
      isValid = false;
      formErrors.formName = "Dado invalido";
    } else {
      formErrors.formName = "";
    }

    if (Validation.isEmpty(formValues.startTimestamp)) {
      isValid = false;
      formErrors.startTimestamp = "Dado invalido";
    } else {
      formErrors.startTimestamp = "";
    }

    if (Validation.isEmpty(formValues.finishTimestamp)) {
      isValid = false;
      formErrors.finishTimestamp = "Dado invalido.";
    } else {
      formErrors.finishTimestamp = "";
    }

    if (Validation.isEmpty(formValues.formKey)) {
      isValid = false;
      formErrors.formKey = "Dado invalido";
    } else {
      formErrors.formKey = "";
    }

    if (Validation.isEmpty(formValues.photoPath)) {
      isValid = false;
      formErrors.photoPath = "Dado invalido.";
    } else {
      formErrors.photoPath = "";
    }

    if (Validation.isEmpty(formValues.data)) {
      isValid = false;
      formErrors.data = "Dado invalido.";
    } else {
      formErrors.data = "";
    }

    if (Validation.isEmpty(formValues.technicianId)) {
      isValid = false;
      formErrors.technicianId = "Dado invalido.";
    } else {
      formErrors.technicianId = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "PATCH",
          body: JSON.stringify({
            form_name: formValues.formName,
            start_timestamp: formValues.startTimestamp,
            finish_timestamp: formValues.finishTimestamp,
            form_key: formValues.formKey,
            photoPath: formValues.photoPath,
            data: JSON.stringify(formValues.data),
            team_id: formValues.teamId,
            created_by: formValues.technicianId,
          }),
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setAlert({
          type: "success",
          message: data.message,
          isVisible: true,
        });
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
        console.log(data);
      }
    } catch (e) {
      console.log(e.message);
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const _fetchFields = async (formKey) => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/fields?form_key=${formKey}`;

    try {
      const result = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await result.json();

      if (data.status === "success") {
        setFields(data.data);
      } else {
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <React.Fragment>
      <PageHeader title={"Actualizar Usuario"} showLoader={isLoading} />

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
            <Form onSubmit={_onSubmitHandler}>
              <Card type={"light"}>
                <CardHeader title={"Formulario"} />
                <CardBody>
                  <Row>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Codigo AF"}
                        type={"text"}
                        name={"formName"}
                        id={"formName"}
                        value={formValues.formName}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o codigo de AF"}
                        error={formValidation.formName}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Inicio"}
                        type={"text"}
                        name={"startTimestamp"}
                        id={"startTimestamp"}
                        value={formValues.startTimestamp}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o apelido nome"}
                        error={formValidation.startTimestamp}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Fim"}
                        type={"text"}
                        name={"finishTimestamp"}
                        id={"finishTimestamp"}
                        value={formValues.finishTimestamp}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o fim"}
                        error={formValidation.finishTimestamp}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormSelect
                        label={"Equipe"}
                        id={"teamId"}
                        name={"teamId"}
                        value={formValues.teamId}
                        onChange={_onChangeHandler}
                        options={teams}
                        error={formValidation.teamId}
                      />
                    </Column>
                  </Row>
                  <Row>
                    <Column classNames={"col-md-3"}>
                      <FormSelect
                        label={"Tecnico"}
                        id={"technicianId"}
                        name={"technicianId"}
                        value={formValues.technicianId}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o codigo de territorio"}
                        type={"search"}
                        error={""}
                        options={technicians}
                      />
                    </Column>
                  </Row>
                  <Row>
                    <Column classNames={"col-md-12"}>
                      <FormTextArea
                        label={"Dados"}
                        id={"data"}
                        name={"data"}
                        value={JSON.stringify(formValues.data, undefined, 4)}
                        onChange={_onChangeDataHandler}
                        placeholder={"Dados"}
                        type={"search"}
                        error={""}
                        options={technicians}
                        rows={20}
                      />
                    </Column>
                  </Row>
                </CardBody>
                <CardFooter>
                  <Button
                    type={"submit"}
                    typeClass={"success"}
                    icon={"save"}
                    title={"Gravar"}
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

export default InstancesEdit;
