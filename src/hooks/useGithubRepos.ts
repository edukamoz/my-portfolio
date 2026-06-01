import { useState, useEffect } from 'react'

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  stars: number
  language: string | null
  htmlUrl: string
  homepage: string | null
  topics: string[]
}

interface GithubRawRepo {
  id: number
  name: string
  fork: boolean
  description: string | null
  stargazers_count: number
  language: string | null
  html_url: string
  homepage: string | null
  topics?: string[]
}

export function useGithubRepos(username: string = 'edukamoz') {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function fetchRepos() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`
        )
        
        if (!response.ok) {
          throw new Error(`Erro ao buscar dados do GitHub (Status: ${response.status})`)
        }

        const data = (await response.json()) as GithubRawRepo[]

        if (active) {
          // Filtra repositórios que não são forks e mapeia os campos necessários
          const mappedRepos: GithubRepo[] = data
            .filter((repo: GithubRawRepo) => !repo.fork)
            .slice(0, 6) // Pega os 6 repositórios mais recentes/ativos
            .map((repo: GithubRawRepo) => ({
              id: repo.id,
              name: repo.name.replace(/-/g, ' ').replace(/_/g, ' '), // deixa o nome mais amigável
              description: repo.description,
              stars: repo.stargazers_count,
              language: repo.language,
              htmlUrl: repo.html_url,
              homepage: repo.homepage,
              topics: repo.topics || []
            }))

          setRepos(mappedRepos)
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Erro desconhecido')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchRepos()

    return () => {
      active = false
    }
  }, [username])

  return { repos, loading, error }
}
