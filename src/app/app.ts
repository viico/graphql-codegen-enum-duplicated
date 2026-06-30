import { Component, signal } from '@angular/core';
import { gql } from 'apollo-angular';
import { RouterOutlet } from '@angular/router';

gql`
  query Posts {
    posts {
      id
      title
      type
      author {
        id
        firstName
        lastName
      }
    }
  }
`;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('graphql-codegen-enum-duplicated');
}
