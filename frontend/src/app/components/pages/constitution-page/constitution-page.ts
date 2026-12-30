import { Component, OnDestroy, inject, signal } from '@angular/core';
import {
  Constitution,
  RemoveSongConstitutionRequestBody,
  SongConstitution,
  UserConstitution,
} from '../../../../../../common/constitution';
import { Observable, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { AddSongForm } from './add-song-form/add-song-form';
import { ArtistContributionType } from '../../../../../../common/artist';
import { Artists } from '../../../services/artists';
import { AsyncPipe } from '@angular/common';
import { Constitutions } from '../../../services/constitutions';
import { HttpErrorResponse } from '@angular/common/http';
import { HttpRequests } from '../../../services/requests/http-requests';
import { SnackbarService } from '../../../services/snackbar';
import { RedirectToArtistPage } from '../../utils/redirect-to-artist-page/redirect-to-artist-page';
import { RedirectToSongPage } from '../../utils/redirect-to-song-page/redirect-to-song-page';
import { RedirectToUserProfile } from '../../utils/redirect-to-user-profile/redirect-to-user-profile';
import { Song } from '../../../../../../common/song';
import { Songs } from '../../../services/songs';
import { Sources } from '../../../services/sources';
import { Title } from '@angular/platform-browser';
import { User } from '../../../../../../common/user';
import { Users } from '../../../services/users';
import type { GradeVoteBody } from '../../../../../../common/votes/grade';

function sortByJoinDate(a: { joinDate: string }, b: { joinDate: string }): number {
  if (a.joinDate === b.joinDate) return 0;
  return a.joinDate < b.joinDate ? -1 : 1;
}

function sortByAddDate(a: { addDate: string }, b: { addDate: string }): number {
  if (a.addDate === b.addDate) return 0;
  return a.addDate < b.addDate ? -1 : 1;
}

@Component({
  selector: 'app-constitution-page',
  imports: [AsyncPipe, AddSongForm, RedirectToUserProfile, RedirectToSongPage, RedirectToArtistPage],
  templateUrl: './constitution-page.html',
})
export class ConstitutionPage implements OnDestroy {
  // Service injections
  private activatedRoute = inject(ActivatedRoute);
  private titleService = inject(Title);
  artists = inject(Artists);
  constitutions = inject(Constitutions);
  users = inject(Users);
  songs = inject(Songs);
  sources = inject(Sources);
  httpRequests = inject(HttpRequests);
  snackbar = inject(SnackbarService);

  private subscriptions: Subscription = new Subscription();

  // Observable of the constitution data
  private constitutionObs: Observable<Constitution | undefined> | undefined;
  constitution = signal<Constitution | undefined>(undefined);
  constitutionError = signal<HttpErrorResponse | undefined>(undefined);

  // Observable of the current user data
  private currentUserObs: Promise<Observable<User> | undefined>;
  currentUser = signal<User | undefined>(undefined);

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  constructor() {
    // Get the constitution from the route
    this.activatedRoute.params.subscribe((params) => {
      const cstId = parseInt(params['id'], 10);

      this.constitutionObs = this.constitutions.get(cstId);
      const subscription = this.constitutionObs.subscribe({
        next: (data) => {
          this.constitution.set(data);
          if (data) this.titleService.setTitle(data.name);
        },
        error: (err) => {
          this.constitutionError.set(err);
        },
      });
      this.subscriptions.add(subscription);
    });

    // Get the current user info
    this.currentUserObs = this.users.getCurrentUser();
    this.currentUserObs.then((userObs) => {
      if (!userObs) return;
      const subscription = userObs.subscribe((user) => {
        this.currentUser.set(user);
      });
      this.subscriptions.add(subscription);
    });
  }

  getSongArtists(song: Song | null): { artist: number; contribution: ArtistContributionType }[] {
    if (!song) return [];
    return song.songArtist;
  }

  getMaxNSongs(constitution: Constitution): number {
    return constitution.nSongs * constitution.userConstitution.length;
  }

  getUserSongCount(constitution: Constitution, uid: string | undefined): number {
    if (!uid) return 0;
    return constitution.songConstitution.filter((s) => s.user === uid).length;
  }

  getUsers(): UserConstitution[] {
    const constitution = this.constitution();
    if (!constitution) return [];

    // Sort users by join date
    const users = constitution.userConstitution;
    users.sort((a, b) => sortByJoinDate(a, b));

    return users;
  }

  getSongs(): SongConstitution[] {
    const constitution = this.constitution();
    if (!constitution) return [];

    // Sort songs by add date
    const songs = constitution.songConstitution;
    songs.sort((a, b) => sortByAddDate(a, b));

    return songs;
  }

  removeSong(song: number): void {
    const constitution = this.constitution();
    if (!constitution) return;

    this.httpRequests
      .authenticatedPostRequest<RemoveSongConstitutionRequestBody>('constitution/removeSong', {
        constitution: constitution.id,
        song,
      })
      .then(() => {
        this.snackbar.showSuccess('Chanson supprimée de la constitution');
      })
      .catch((err) => {
        console.error(err);
        this.snackbar.showError('Échec de la suppression de la chanson');
      });
  }

  grade(event: Event, songConstitution: number): void {
    const body: GradeVoteBody = {
      grade: (event.target as HTMLInputElement).valueAsNumber,
      songConstitution: songConstitution,
    };

    this.httpRequests.authenticatedPutRequest<GradeVoteBody>('grade/', body);
  }
}
