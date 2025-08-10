import { Component } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-list-users',
  standalone:false,
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.scss'
})
export class ListUsersComponent {
  users: any[] = [];
  roles = ["admin", "editeur", "redacteur","lecteur"]; 

  constructor(private userService: UserService) { }

  ngOnInit(): void {
  this.userService.getAll().subscribe(
      (data: any) => {
        this.users = data.data.map((u: any) => ({
          ...u,
          selectedRole: u.role
        }));
      },
      (err) => {
        console.error("Erreur lors de la récupération des utilisateurs :", err);
        alert("Impossible de récupérer la liste des utilisateurs. Réessayez plus tard.");
      }
    )
  }


updateUserRole(user: any) {
  console.log("user",user)

    this.userService.updateRole(user._id, user.selectedRole).subscribe(
      () => {
        alert(`Rôle de ${user.nom} mis à jour en ${user.selectedRole}`);
      },
      (err) => {
        console.error("Erreur lors de la mise à jour du rôle :", err);
        alert("Impossible de mettre à jour le rôle. Réessayez plus tard.");
    
    });
  
  }}
