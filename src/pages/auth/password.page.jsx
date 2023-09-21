import React, { useState } from "react";
import PageHeader from "../../components/page_header.component";
import Validation from "../../utils/validation.util";
import Alert from "../../components/alert.component";
import FormInput from "../../components/form/form_input.component";
import FormSelect from "../../components/form/form_select.component";
import Form from "../../components/form/form.component";
import Button from "../../components/button/button.component";

import CardHeader from "../../components/card/card_header.component";
import CardBody from "../../components/card/card_body.component";
import CardFooter from "../../components/card/card_footer.component";
import Card from "../../components/card/card.component";

import Row from "../../layouts/row.component";
import Column from "../../layouts/column.component";
import SectionContent from "../../layouts/section_content.layout";
import { useSelector } from "react-redux";

const AuthPassword = () => {
  const token = useSelector((state) => state.user.token);

  const [isLoading, setIsLoading] = useState(false);

  const [alert, setAlert] = useState({
    type: "success",
    message: "Senha actualizada com sucesso",
    isVisible: false,
  });
  const [formValues, setFormValues] = useState({
    currentPassword: "",
    password: "",
    passwordConfirmation: "",
  });

  const [formValidation, setFormValidation] = useState({
    currentPassword: "",
    password: "",
    passwordConfirmation: "",
  });

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onClearHandler = () => {
    setFormValues({
      currentPassword: "",
      password: "",
      passwordConfirmation: "",
    });
    setFormValidation({
      currentPassword: "",
      password: "",
      passwordConfirmation: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      currentPassword: "",
      password: "",
      passwordConfirmation: "",
    };

    if (Validation.isEmpty(formValues.currentPassword)) {
      isValid = false;
      formErrors.currentPassword = "Nome invalido";
    } else {
      formErrors.currentPassword = "";
    }

    if (Validation.isEmpty(formValues.password)) {
      isValid = false;
      formErrors.password = "Apelido invalido";
    } else {
      formErrors.password = "";
    }

    if (Validation.isEmpty(formValues.passwordConfirmation)) {
      isValid = false;
      formErrors.passwordConfirmation = "Email invalido";
    } else {
      formErrors.passwordConfirmation = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    const formData = new FormData();

    formData.append("current_password", formValues.currentPassword);
    formData.append("password", formValues.password);
    formData.append("password_confirmation", formValues.passwordConfirmation);

    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/auth/update_password`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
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
        console.log(data);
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
      <PageHeader title={"Actualizar Senha"} showLoader={isLoading} />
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
                        label={"Senha actual"}
                        type={"password"}
                        name={"currentPassword"}
                        id={"currentPassword"}
                        value={formValues.currentPassword}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a senha actual"}
                        error={formValidation.currentPassword}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Nova Senha"}
                        type={"password"}
                        name={"password"}
                        id={"password"}
                        value={formValues.password}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a nova senha"}
                        error={formValidation.password}
                      />
                    </Column>
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Confirme a senha"}
                        type={"password"}
                        name={"passwordConfirmation"}
                        id={"passwordConfirmation"}
                        value={formValues.passwordConfirmation}
                        onChange={_onChangeHandler}
                        placeholder={"Repita a nova senha"}
                        error={formValidation.passwordConfirmation}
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

export default AuthPassword;
