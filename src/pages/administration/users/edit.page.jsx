import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/page_header.component";
import Validation from "../../../utils/validation.util";
import Alert from "../../../components/alert.component";
import { useParams } from "react-router-dom";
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
import { useSelector } from "react-redux";

const resource = "users";
const UsersEdit = () => {
  const token = useSelector((state) => state.user.token);

  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({
    type: "success",
    message: "Usuario actualizado com sucesso",
    isVisible: false,
  });

  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    profileCode: "",
    originId: "",
  });

  const [formValidation, setFormValidation] = useState({
    firstName: "",
    lastName: "",
    email: "",
    profileCode: "",
    originId: "",
  });

  const params = useParams();

  const [isLoadingProfiles, lkProfiles] = useFetch(
    `${process.env.REACT_APP_API_URL}/lk_profiles`
  );

  const [isLoadingOrigins, origins] = useFetch(
    `${process.env.REACT_APP_API_URL}/origins`
  );

  const fetchResource = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setFormValues({
          firstName: data.data.first_name,
          lastName: data.data.last_name,
          email: data.data.email,
          profileCode: data.data.profile_code,
          originId: data.data.origin_id,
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

  const _onClearHandler = () => {
    setFormValues({
      firstName: "",
      lastName: "",
      email: "",
      profileCode: "",
      originId: "",
    });
    setFormValidation({
      firstName: "",
      lastName: "",
      email: "",
      profileCode: "",
      originId: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      firstName: "",
      lastName: "",
      email: "",
      profileCode: "",
      originId: "",
    };

    if (Validation.isEmpty(formValues.firstName)) {
      isValid = false;
      formErrors.firstName = "Nome invalido";
    } else {
      formErrors.firstName = "";
    }

    if (Validation.isEmpty(formValues.lastName)) {
      isValid = false;
      formErrors.lastName = "Apelido invalido";
    } else {
      formErrors.lastName = "";
    }

    if (Validation.isEmpty(formValues.email)) {
      isValid = false;
      formErrors.email = "Email invalido";
    } else {
      formErrors.email = "";
    }

    if (Validation.isEmpty(formValues.profileCode)) {
      isValid = false;
      formErrors.profileCode = "Perfil invalido.";
    } else {
      formErrors.profileCode = "";
    }

    if (Validation.isEmpty(formValues.originId)) {
      isValid = false;
      formErrors.originId = "Perfil invalido.";
    } else {
      formErrors.originId = "";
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
            first_name: formValues.firstName,
            last_name: formValues.lastName,
            email: formValues.email,
            profile_code: formValues.profileCode,
            origin_id: formValues.originId,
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
                        label={"Nome"}
                        type={"text"}
                        name={"firstName"}
                        id={"firstName"}
                        value={formValues.firstName}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o primeiro nome"}
                        error={formValidation.firstName}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Apelido"}
                        type={"text"}
                        name={"lastName"}
                        id={"lastName"}
                        value={formValues.lastName}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o apelido nome"}
                        error={formValidation.lastName}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Email"}
                        type={"email"}
                        name={"email"}
                        id={"email"}
                        value={formValues.email}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o email"}
                        error={formValidation.email}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormSelect
                        label={"Perfil"}
                        name={"profileCode"}
                        id={"profileCode"}
                        value={formValues.profileCode}
                        onChange={_onChangeHandler}
                        error={formValidation.profileCode}
                        options={lkProfiles}
                      />
                    </Column>
                  </Row>
                  <Row>
                    <Column classNames="col-md-3">
                      <FormSelect
                        label={"Origem"}
                        name={"originId"}
                        id={"originId"}
                        value={formValues.originId}
                        onChange={_onChangeHandler}
                        error={formValidation.originId}
                        options={origins}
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

export default UsersEdit;
