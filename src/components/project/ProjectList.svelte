<script lang="ts">
  import type { Project } from '../../constants/projects';
  import ProjectModal from './ProjectModal.svelte';

  let { projects }: { projects: Project[] } = $props();

  const featured = $derived(projects.filter((project) => project.featured && project.imageUrl));
  const archive = $derived(projects.filter((project) => !project.featured || !project.imageUrl));
  let selected = $state<Project | null>(null);
</script>

{#snippet title(project: Project)}
  <span class="title">
    <span class="name">{project.name}</span>
    {#if project.private}<span class="badge">Private</span>{/if}
  </span>
{/snippet}

{#if featured.length}
  <ul class="featured">
    {#each featured as project (project.name)}
      <li>
        <button class="project feature" type="button" aria-haspopup="dialog" onclick={() => (selected = project)}>
          <img class="preview" src={project.imageUrl} alt="" loading="lazy" decoding="async" />
          <span class="feature-heading">
            {@render title(project)}
            <span class="date">{project.date}</span>
          </span>
          <span class="summary">{project.shortDescription}</span>
          <span class="tech">{project.techStack.join(' · ')}</span>
        </button>
      </li>
    {/each}
  </ul>
{/if}

{#if archive.length}
  <div class="archive">
    <h3>Archive</h3>
    <ul>
      {#each archive as project (project.name)}
        <li>
          <button class="project archive-row" type="button" aria-haspopup="dialog" onclick={() => (selected = project)}>
            <span class="date">{project.date.slice(0, 4)}</span>
            {@render title(project)}
            <span class="summary">{project.shortDescription}</span>
          </button>
        </li>
      {/each}
    </ul>
  </div>
{/if}

<ProjectModal project={selected} onclose={() => (selected = null)} />

<style>
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .project {
    display: grid;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }

  .project:hover .name {
    color: var(--accent);
  }

  .project:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  .featured {
    display: grid;
    gap: 2.5rem;
  }

  .feature {
    gap: 0.45rem;
    border-radius: 0.625rem;
  }

  .preview {
    display: block;
    width: 100%;
    aspect-ratio: 2 / 1;
    object-fit: cover;
    border-radius: inherit;
  }

  .feature-heading,
  .title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.35rem 0.65rem;
  }

  .feature-heading {
    justify-content: space-between;
    margin-top: 0.5rem;
  }

  .name,
  .summary {
    overflow-wrap: anywhere;
    word-break: keep-all;
  }

  .name {
    font-weight: 650;
  }

  .feature .name {
    font-size: 1.18rem;
  }

  .badge {
    padding: 0.05rem 0.45rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--muted);
    font-size: 0.65rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .date,
  .tech {
    color: var(--muted);
    font-size: 0.8rem;
  }

  .date {
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .summary {
    color: var(--muted);
    font-size: 0.9rem;
  }

  .featured + .archive {
    margin-top: 3rem;
  }

  h3 {
    margin-bottom: 0.75rem;
    font-size: 1rem;
    font-weight: 650;
  }

  .archive li {
    border-top: 1px solid var(--line);
  }

  .archive li:last-child {
    border-bottom: 1px solid var(--line);
  }

  .archive-row {
    grid-template-columns: 3rem minmax(0, 15rem) minmax(0, 1fr);
    align-items: baseline;
    gap: 0.25rem 0.75rem;
    padding: 0.8rem 0;
  }

  @media (max-width: 37rem) {
    .archive-row {
      grid-template-columns: 2.75rem minmax(0, 1fr);
    }

    .archive-row .summary {
      grid-column: 2;
    }
  }
</style>
