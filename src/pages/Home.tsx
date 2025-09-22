import {
    IonButton, IonCol,
    IonContent, IonGrid,
    IonHeader,
    IonItem,
    IonLabel,
    IonList, IonLoading,
    IonPage, IonRow, IonText,
    IonTitle,
    IonToolbar
} from '@ionic/react';
import './Home.css';
import {getUsers, User} from "../data/UsersData";
import React from "react";

const Home: React.FC = () => {
    const [users, setUsers] = React.useState<User[]>();
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    async function loadUsers() {
        setLoading(true);
        getUsers()
            .then(
                res => {
                    setUsers(res)
                    setLoading(false);
                    setError(null);

                }
            )
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });

    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>User API</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Users Database</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <IonGrid>
                    <IonRow className="ion-justify-content-center">
                        <IonCol size="auto">
                            <IonButton onClick={loadUsers}>Get Users</IonButton>
                        </IonCol>
                    </IonRow>
                </IonGrid>
                <IonLoading isOpen={loading} message="Chargement..."/>
                {users && users.length === 0 && !loading && (
                    <div className="ion-text-center">
                        <IonText color="danger" className="ion-padding">No users found!</IonText>
                    </div>

                )}
                {error && (
                    <div className="ion-text-center">
                        <IonText color="danger" className="ion-padding">Error: {error}</IonText>
                    </div>
                )}
                {users &&
                    <IonList>
                        {users.map(user => (
                            <IonItem routerLink={`/users/${user.id}`} key={user.id}>
                                <IonLabel>
                                    <h2>{user.firstName} {user.lastName}</h2>
                                    <p>Email: {user.email}</p>
                                    <p>Age: {user.age}</p>
                                    <p>Gender: {user.gender}</p>
                                    <p>Birthday: {user.birthDate}</p>
                                </IonLabel>
                            </IonItem>
                        ))}
                    </IonList>}
            </IonContent>
        </IonPage>
    );
};

export default Home;
