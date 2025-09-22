import {User, getUser} from "../data/UsersData";
import React, {useEffect, useState} from "react";
import {useParams} from "react-router";
import {
    IonBackButton,
    IonButtons,
    IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip, IonContent,
    IonHeader, IonIcon, IonItem, IonLabel, IonPage, IonTitle, IonToolbar,
} from "@ionic/react";
import {calendar, mail, person} from "ionicons/icons";


const ViewUser: React.FC = () => {
    const [user, setUser] = useState<User>();
    const {id} = useParams<{ id: string }>();


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getUser(parseInt(id));
                setUser(res);
            } catch (error) {
                console.error('Erreur lors de la récupération de l\'utilisateur:', error);
            }
        };

        fetchUser();
    }, []);


    return (
        user &&
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonBackButton defaultHref="/home"/>
                    </IonButtons>
                    <IonTitle>Detail User</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent fullscreen>
                {user && (
                    <IonCard>
                        <IonCardHeader>
                            <IonCardTitle>{user.firstName} {user.lastName}</IonCardTitle>
                            <IonCardSubtitle>
                                <IonChip color="primary">{user.gender}</IonChip>
                            </IonCardSubtitle>
                        </IonCardHeader>

                        <IonCardContent>
                            <IonItem lines="none">
                                <IonIcon icon={mail} slot="start"/>
                                <IonLabel>{user.email}</IonLabel>
                            </IonItem>

                            <IonItem lines="none">
                                <IonIcon icon={calendar} slot="start"/>
                                <IonLabel>{user.birthDate}</IonLabel>
                            </IonItem>

                            <IonItem lines="none">
                                <IonIcon icon={person} slot="start"/>
                                <IonLabel>Âge: {user.age} ans</IonLabel>
                            </IonItem>
                        </IonCardContent>
                    </IonCard>
                )}
            </IonContent>
        </IonPage>
    );
}

export default ViewUser;